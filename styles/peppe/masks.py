import sys, subprocess, numpy as np, cv2
from ai_edge_litert.interpreter import Interpreter
src, out, model = sys.argv[1], sys.argv[2], sys.argv[3]
W, H = 720, 1280
it = Interpreter(model_path=model, num_threads=4); it.allocate_tensors()
ii = it.get_input_details()[0]['index']; oi = it.get_output_details()[0]['index']
def run(img):
    x = cv2.resize(img, (256, 256), interpolation=cv2.INTER_AREA).astype(np.float32)[None] / 255
    it.set_tensor(ii, x); it.invoke(); return it.get_tensor(oi)[0, ..., 0].copy()
rd = subprocess.Popen(['ffmpeg','-v','error','-i',src,'-vf',f'scale={W}:{H},fps=30','-f','rawvideo','-pix_fmt','rgb24','-'], stdout=subprocess.PIPE)
masks=[]; frames=[]
while True:
    raw = rd.stdout.read(W*H*3)
    if len(raw) < W*H*3: break
    f = np.frombuffer(raw, np.uint8).reshape(H, W, 3)
    m = cv2.resize(run(f), (W, H))
    for y0 in (150, 560):   # two square crops: upper body, lower body
        c = f[y0:y0+W]; mc = cv2.resize(run(c), (W, W)); m[y0:y0+W] = np.maximum(m[y0:y0+W], mc)
    masks.append((np.clip(m,0,1)*255).astype(np.uint8)); frames.append(f.copy())
masks=np.array(masks); frames=np.array(frames); print('frames', len(masks))
# clean plate: per-pixel median over the frames where the pixel is clearly background
bg = (masks < 40)
cnt = bg.sum(0)
plate = np.zeros((H, W, 3), np.float32)
for c in range(3):
    ch = np.where(bg, frames[..., c], 0).astype(np.float32); plate[..., c] = ch.sum(0) / np.maximum(cnt, 1)
hole = (cnt < 6).astype(np.uint8) * 255
hole = cv2.dilate(hole, np.ones((9, 9), np.uint8))
plate8 = cv2.inpaint(np.clip(plate, 0, 255).astype(np.uint8), hole, 9, cv2.INPAINT_TELEA)
np.save(out + '-masks.npy', masks); cv2.imwrite(out + '-plate.png', plate8[..., ::-1]); cv2.imwrite(out + '-hole.png', hole)
print('trou', round(float((hole > 0).mean()) * 100, 1), '% de l image')
