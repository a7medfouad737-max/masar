#!/bin/bash
# يبني حلقة بودكاست كاملة من ملف سكربت JSON: كل جزء بيتصوّت لوحده على proxy مسار (action=tts عبر GET)،
# وبعدين بيتجمّع MP3 واحد. الاستخدام:
#   PROXY_URL='https://script.google.com/macros/s/XXX/exec' ./make-episode.sh quality-l1
set -e
PROXY_URL="${PROXY_URL:?set PROXY_URL}"
ID="${1:?usage: make-episode.sh <lecture-id>}"
JSON="/workspace/masar-podcast/scripts/${ID}.json"
OUT="${OUT:-/downloads/podcast-${ID}.mp3}"
WORK="/tmp/pod-${ID}"
mkdir -p "$WORK"
rm -f "$WORK"/part*.wav "$WORK"/part*.mp3 "$WORK"/list.txt

PROXY_URL="$PROXY_URL" python3 "/workspace/masar-podcast/tts_parts.py" "$JSON" "$WORK"

for f in $(ls "$WORK"/part*.wav | sort -V); do
  b=$(basename "$f" .wav)
  ffmpeg -y -loglevel error -i "$f" -codec:a libmp3lame -b:a 96k -ar 24000 -ac 1 "$WORK/$b.mp3"
  echo "file '$WORK/$b.mp3'" >> "$WORK/list.txt"
done

ffmpeg -y -loglevel error -f concat -safe 0 -i "$WORK/list.txt" -c copy "$OUT"
ls -l "$OUT"
ffprobe -v error -show_entries format=duration,size,bit_rate -of default=nw=1 "$OUT"
