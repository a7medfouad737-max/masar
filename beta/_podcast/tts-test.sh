#!/bin/bash
# اختبار action=tts على proxy مسار: يبعت نص قصير، يستقبل WAV base64، يحوّله MP3، ويطبع المدة والحجم.
# الاستخدام: PROXY_URL='https://script.google.com/macros/s/XXX/exec' ./tts-test.sh [ملف-النص]
set -e
PROXY_URL="${PROXY_URL:?set PROXY_URL}"
SCRIPT_FILE="${1:-/workspace/masar-podcast/test-script-30s.txt}"
OUT="${OUT:-/downloads/podcast-tts-test.mp3}"
TMP=/tmp/tts-test
mkdir -p "$TMP"

python3 - "$SCRIPT_FILE" <<'PY'
import json,sys,urllib.parse,urllib.request,os,base64
text=open(sys.argv[1],encoding='utf-8').read().strip()
url=os.environ['PROXY_URL']
data=urllib.parse.urlencode({'action':'tts','text':text,'s1':'Host A','s2':'Host B','v1':'Kore','v2':'Puck'}).encode()
req=urllib.request.Request(url,data=data,headers={'Content-Type':'application/x-www-form-urlencoded'})
with urllib.request.urlopen(req,timeout=180) as r:
    raw=r.read()
try:
    j=json.loads(raw.decode('utf-8'))
except Exception:
    print('NOT JSON:',raw[:300]); sys.exit(1)
if not j.get('ok'):
    print('ERR:',json.dumps(j)[:500]); sys.exit(1)
b=base64.b64decode(j['audio'])
open('/tmp/tts-test/out.wav','wb').write(b)
print('seconds(server)=',j.get('seconds'),'wav bytes=',len(b))
PY

ffmpeg -y -loglevel error -i "$TMP/out.wav" -codec:a libmp3lame -b:a 96k -ar 24000 -ac 1 "$OUT"
ls -l "$OUT"
ffprobe -v error -show_entries format=duration,size,bit_rate -of default=nw=1 "$OUT"
