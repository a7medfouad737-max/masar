import json, os, sys, time, base64, urllib.parse, urllib.request

src, work = sys.argv[1], sys.argv[2]
url = os.environ['PROXY_URL']
doc = json.load(open(src, encoding='utf-8'))

for part in doc['parts']:
    text = part['text'].strip()
    q = urllib.parse.urlencode({'action': 'tts', 'text': text, 's1': 'Host A', 's2': 'Host B'})
    full = url + ('&' if '?' in url else '?') + q
    ok = False
    for attempt in range(3):
        try:
            t0 = time.time()
            with urllib.request.urlopen(full, timeout=110) as r:
                raw = r.read()
            j = json.loads(raw.decode('utf-8'))
            if not j.get('ok'):
                print('part', part['id'], 'ERR', json.dumps(j, ensure_ascii=False)[:300], flush=True)
                sys.exit(1)
            wav = base64.b64decode(j['audio'])
            if len(wav) < 20000:
                print('part', part['id'], 'too small', len(wav), 'retry', flush=True)
                raise ValueError('small')
            open(os.path.join(work, 'part%d.wav' % part['id']), 'wb').write(wav)
            print('part', part['id'], 'ok seconds=', j.get('seconds'), 'wav=', len(wav), 'took=', round(time.time() - t0, 1), flush=True)
            ok = True
            break
        except SystemExit:
            raise
        except Exception as e:
            print('part', part['id'], 'retry', attempt + 1, repr(e)[:200], flush=True)
            time.sleep(8)
    if not ok:
        sys.exit('part %s failed' % part['id'])
