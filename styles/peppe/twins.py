import sys, subprocess, numpy as np, cv2
src, masksf, platef, dst = sys.argv[1:5]
T0 = float(sys.argv[5]); END = float(sys.argv[6]); HOLD = float(sys.argv[7])
W, H = 1440, 2560; D = 300  # final half-distance between the two, in px
masks = np.load(masksf)
plate = cv2.resize(cv2.imread(platef), (W, H), interpolation=cv2.INTER_CUBIC)[..., ::-1].astype(np.float32)
rd = subprocess.Popen(['ffmpeg','-v','error','-i',src,'-vf',f'scale={W}:{H},fps=30','-f','rawvideo','-pix_fmt','rgb24','-'], stdout=subprocess.PIPE)
wr = subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-t',str(END),'-i',src,'-map','0:v','-map','1:a','-af',f'apad=pad_dur={HOLD}','-c:v','libx264','-crf','14','-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest',dst], stdin=subprocess.PIPE)
def clean(m8):
    m = (m8 > 222).astype(np.uint8); m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((7, 7), np.uint8))
    n, lab, st, _ = cv2.connectedComponentsWithStats(m, 8)
    if n > 1: m = (lab == 1 + np.argmax(st[1:, cv2.CC_STAT_AREA])).astype(np.uint8)
    m = cv2.erode(m, np.ones((3, 3), np.uint8)).astype(np.float32)
    return cv2.GaussianBlur(m, (0, 0), 1.6)
prev = None; n = 0; last = None
while True:
    raw = rd.stdout.read(W * H * 3)
    if len(raw) < W * H * 3: break
    t = n / 30
    if t >= END: break
    f = np.frombuffer(raw, np.uint8).reshape(H, W, 3)
    if t < T0: out = f
    else:
        m = clean(masks[min(n, len(masks) - 1)])
        if prev is not None: m = .7 * m + .3 * prev
        prev = m
        Mk = cv2.resize(m, (W, H), interpolation=cv2.INTER_LINEAR)
        p = min(1, (t - T0) / .3); e = 1 - (1 - p) ** 3; d = D * e
        ff = f.astype(np.float32); out = plate.copy()
        for dx, flip in ((d, True), (-d, False)):
            im, k = (ff[:, ::-1], Mk[:, ::-1]) if flip else (ff, Mk)
            A = np.float32([[1, 0, dx], [0, 1, 0]])
            im = cv2.warpAffine(im, A, (W, H)); k = cv2.warpAffine(k, A, (W, H))[..., None]
            if flip: k = k * e      # the twin fades in as it slides out
            out = im * k + out * (1 - k)
        if p < 1: out = ff * (1 - e) + out * e     # blend from the untouched frame
        out = np.clip(out, 0, 255).astype(np.uint8)
    last = out; wr.stdin.write(out.tobytes()); n += 1
for _ in range(int(HOLD * 30)): wr.stdin.write(last.tobytes())
wr.stdin.close(); wr.wait(); print('frames', n)
