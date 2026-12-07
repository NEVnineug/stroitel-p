"""Convert downloaded original images into optimized WebP variants.

Usage: python3 tools/optimize_images.py <manifest.json> <raw_dir> <out_dir> <meta_out.json>

For every manifest key two files are written: <key>.webp (large) and <key>-sm.webp (thumbnail).
Image dimensions are stored in meta_out.json so templates can emit width/height (no layout shift).
"""
import json, os, sys, re
from concurrent.futures import ProcessPoolExecutor
from PIL import Image, ImageOps

PROFILES = {
    #            large max width, quality, small width, quality
    'default': (1600, 72, 720, 66),
    'content': (1000, 55, 480, 50),
    'doc':     (1800, 80, 600, 70),
    'layout':  (2000, 82, 640, 72),
    'hero':    (2200, 70, 960, 64),
}

def slug(key):
    key = key.replace(' ', '-')
    return re.sub(r'[^\w\-/.]', '', key)

def work(args):
    key, profile, raw_dir, out_dir = args
    src = os.path.join(raw_dir, key.replace('/', '__'))
    if not os.path.exists(src):
        return key, None
    try:
        im = Image.open(src)
        im = ImageOps.exif_transpose(im)
    except Exception as e:  # noqa
        return key, None
    if im.mode not in ('RGB', 'RGBA'):
        im = im.convert('RGBA' if 'transparency' in im.info else 'RGB')
    lw, lq, sw, sq = PROFILES.get(profile, PROFILES['default'])
    base = os.path.join(out_dir, slug(key))
    os.makedirs(os.path.dirname(base), exist_ok=True)
    w, h = im.size
    def save(maxw, q, path):
        if w > maxw:
            r = im.resize((maxw, round(h * maxw / w)), Image.LANCZOS)
        else:
            r = im
        r.save(path, 'WEBP', quality=q, method=6)
        return r.size
    L = save(lw, lq, base + '.webp')
    S = save(sw, sq, base + '-sm.webp')
    return key, {'w': L[0], 'h': L[1], 'sw': S[0], 'sh': S[1], 'path': slug(key)}

if __name__ == '__main__':
    manifest, raw_dir, out_dir, meta_out = sys.argv[1:5]
    M = json.load(open(manifest))
    def prof(key, e):
        if key.startswith('doc/'): return 'doc'
        if '/layouts/' in key or key.startswith('grani/layouts'): return 'layout'
        if key.startswith('cert_'): return 'doc'
        if e['profile'] == 'hero': return 'hero'
        if e['profile'] == 'content': return 'content'
        return 'default'
    jobs = [(k, prof(k, e), raw_dir, out_dir) for k, e in M.items()]
    meta = {}
    with ProcessPoolExecutor() as ex:
        for k, m in ex.map(work, jobs, chunksize=8):
            if m: meta[k] = m
    json.dump(meta, open(meta_out, 'w'), ensure_ascii=False, indent=0, sort_keys=True)
    print('converted', len(meta), 'of', len(M))
