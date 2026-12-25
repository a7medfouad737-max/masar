import json, os, sys, time, base64, urllib.parse, urllib.request

P = os.environ['PROXY_URL']
work = '/tmp/pod-quality-l1'
doc = json.load(open('/workspace/masar-podcast/scripts/quality-l1.json', encoding='utf-8'))
target = sys.argv[1] if len(sys.argv) > 1 else '4'
part = [p for p in doc['parts'] if str(p['id']) == target][0]
lines = [l for l in part['text'].split('\n') if l.strip()]
half = len(lines) // 2
chunks = ['\n'.join(lines[:half]), '\n'.join(lines[half:])]
for i, ch in enumerate(chunks):
    f = os.path.join(work, 'part%s%s.wav' % (target, 'a' if i == 0 else 'b'))
    if os.path.exists(f) and os.path.getsize(f) > 20000:
        print('skip', f, flush=True)
        continue
    q = urllib.parse.urlencode({'action': 'tts', 'text': ch, 's1': 'Host A', 's2': 'Host B'})
    t0 = time.time()
    try:
        with urllib.request.urlopen(P + '?' + q, timeout=100) as r:
            j = json.loads(r.read().decode('utf-8'))
        if 'audio' not in j:
            print('chunk', i, 'JSON', json.dumps(j, ensure_ascii=False)[:400], flush=True)
            continue
        wav = base64.b64decode(j['audio'])
        open(f, 'wb').write(wav)
        print('chunk', i, 'seconds=', j.get('seconds'), 'bytes=', len(wav), 'took=', round(time.time() - t0, 1), flush=True)
    except Exception as e:
        print('chunk', i, 'ERR', repr(e)[:200], flush=True)
