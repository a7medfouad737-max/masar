import json, os, sys

BASE = '/workspace/masar-podcast'
src = json.load(open(os.path.join(BASE, 'sources.json'), encoding='utf-8'))
os.makedirs(os.path.join(BASE, 'src'), exist_ok=True)
for lid, text in src.items():
    open(os.path.join(BASE, 'src', lid + '.txt'), 'w', encoding='utf-8').write(text)
print('wrote', len(src), 'files to', os.path.join(BASE, 'src'))
