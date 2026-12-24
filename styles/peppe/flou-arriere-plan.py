import sys, subprocess, numpy as np, cv2
from ai_edge_litert.interpreter import Interpreter
src, dst, model = sys.argv[1], sys.argv[2], sys.argv[3]
W, H = 1620, 2880
it = Interpreter(model_path=model, num_threads=4); it.allocate_tensors()
ii = it.get_input_details()[0]['index']; oi = it.get_output_details()[0]['index']
def run(img):
    x = cv2.resize(img, (256, 256), interpolation=cv2.INTER_AREA).astype(np.float32)[None] / 255
    it.set_tensor(ii, x); it.invoke(); return it.get_tensor(oi)[0, ..., 0].copy()
rd = subprocess.Popen(['ffmpeg','-v','error','-i',src,'-vf',f'scale={W}:{H}','-f','rawvideo','-pix_fmt','rgb24','-'], stdout=subprocess.PIPE)
wr = subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-i',src,'-map','0:v','-map','1:a','-c:v','libx264','-crf','13','-preset','veryfast','-pix_fmt','yuv420p','-c:a','copy','-shortest',dst], stdin=subprocess.PIPE)
sw, sh = 405, 720; prev = None; n = 0
while True:
    raw = rd.stdout.read(W * H * 3)
    if len(raw) < W * H * 3: break
    f = np.frombuffer(raw, np.uint8).reshape(H, W, 3)
    s = cv2.resize(f, (sw, sh), interpolation=cv2.INTER_AREA)
    m = cv2.resize(run(s), (sw, sh))
    # second pass on a square crop around the head and shoulders (better detail on the cap)
    y0 = 150; c = s[y0:y0 + sw]; mc = cv2.resize(run(c), (sw, sw)); m[y0:y0 + sw] = np.maximum(m[y0:y0 + sw], mc)
    m = np.clip((m - .22) / .4, 0, 1)
    m = cv2.dilate(m, np.ones((5, 5), np.uint8)); m = cv2.GaussianBlur(m, (0, 0), 2.2)
    if prev is not None: m = .6 * m + .4 * prev
    prev = m
    M = cv2.resize(m, (W, H), interpolation=cv2.INTER_LINEAR)[..., None]
    # background: strong blur on a small copy (bokeh), darker and a little warmer
    b = cv2.GaussianBlur(cv2.resize(f, (sw, sh), interpolation=cv2.INTER_AREA), (0, 0), 7.5)
    b = cv2.resize(b, (W, H), interpolation=cv2.INTER_CUBIC).astype(np.float32) * np.array([.70, .64, .58], np.float32)
    out = f.astype(np.float32) * M + b * (1 - M)
    wr.stdin.write(np.clip(out, 0, 255).astype(np.uint8).tobytes()); n += 1
wr.stdin.close(); wr.wait(); print('frames', n)
