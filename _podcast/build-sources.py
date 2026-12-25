import json, os, glob

BASE = '/workspace/masar-podcast'
out = {}
for f in sorted(glob.glob(os.path.join(BASE, 'src', '*.txt'))):
    lid = os.path.basename(f)[:-4]
    out[lid] = open(f, encoding='utf-8').read()

json.dump(out, open(os.path.join(BASE, 'sources.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('lectures', len(out), 'chars', sum(len(v) for v in out.values()))
