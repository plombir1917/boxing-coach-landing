"""Слои для эффекта глубины на первом экране.

Вход: public/img/hero-bg.jpg (после grade.sh) и маска тренера photos-src/hero-person.png
(~/code/video/tools/vision/cutout photos-src/hero-bg.jpg photos-src/hero-person.png).
Выход: hero-fg (тренер с прозрачностью) и hero-back (фон, где место тренера заполнено размытым
окружением, чтобы при сдвиге слоёв не было дыр) — jpg/png и WebP 800/1200/1600.
Запуск: tools/enh/bin/python scripts/depth.py  (нужны numpy и Pillow).
"""
import numpy as np
from PIL import Image, ImageFilter
from pathlib import Path

root = Path(__file__).resolve().parent.parent / 'photos-src'
img = Image.open(root.parent / 'public/img/hero-bg.jpg').convert('RGB')
W, H = img.size
rgb = np.asarray(img).astype(np.float32) / 255
person = np.asarray(Image.open(root / 'hero-person.png').convert('RGBA'))[..., 3].astype(np.float32) / 255

alpha = person
fg = np.dstack([rgb, alpha])
fg_img = Image.fromarray((fg * 255).astype(np.uint8), 'RGBA')

# фон: дыру (с запасом) заполняем «push-pull» — усреднением окружения по пирамиде
hole = Image.fromarray((alpha * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(31))
known = 1 - np.asarray(hole).astype(np.float32) / 255
def pushpull(c, w):
    if min(c.shape[:2]) <= 4:
        m = (c * w[..., None]).sum((0, 1)) / max(w.sum(), 1e-6)
        return np.broadcast_to(m, c.shape).copy()
    h2, w2 = (c.shape[0] + 1) // 2, (c.shape[1] + 1) // 2
    cs = np.asarray(Image.fromarray((c * w[..., None] * 255).clip(0, 255).astype(np.uint8)).resize((w2, h2), Image.BOX)).astype(np.float32) / 255
    ws = np.asarray(Image.fromarray((w * 255).astype(np.uint8)).resize((w2, h2), Image.BOX)).astype(np.float32) / 255
    cs = np.where(ws[..., None] > 1e-3, cs / np.maximum(ws[..., None], 1e-3), 0)
    coarse = pushpull(cs, (ws > 1e-3).astype(np.float32))
    up = np.asarray(Image.fromarray((coarse * 255).clip(0, 255).astype(np.uint8)).resize((c.shape[1], c.shape[0]), Image.BILINEAR)).astype(np.float32) / 255
    return c * w[..., None] + up * (1 - w[..., None])
filled = pushpull(rgb, known)
filled_img = Image.fromarray((filled * 255).clip(0, 255).astype(np.uint8))
blur = np.asarray(filled_img.filter(ImageFilter.GaussianBlur(18))).astype(np.float32) / 255
k = known[..., None]
back = rgb * k + blur * (1 - k)
back_img = Image.fromarray((back * 255).clip(0, 255).astype(np.uint8))
out = root.parent / 'public/img/w'
for w in (800, 1200, 1600):
    tw = min(w, W); th = round(H * tw / W)
    back_img.resize((tw, th), Image.LANCZOS).save(out / f'hero-back-{w}.webp', quality=86, method=6)
    fg_img.resize((tw, th), Image.LANCZOS).save(out / f'hero-fg-{w}.webp', quality=88, method=6)
back_img.save(root.parent / 'public/img/hero-back.jpg', quality=90)
fg_img.save(root.parent / 'public/img/hero-fg.png', optimize=True)
print('ok', W, H)
