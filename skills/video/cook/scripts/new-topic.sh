#!/bin/bash
# new-topic.sh VIDEO topic-name
set -euo pipefail
[ $# -eq 2 ] || { echo "usage: new-topic.sh VIDEO topic-name"; exit 1; }
root="${COOK_ROOT:-$PWD}"; v="$1"; name="$2"; t="$root/$name"
[ -f "$v" ] || { echo "No such video: $v"; exit 1; }
[[ "$name" =~ ^[a-z0-9][a-z0-9-]*$ ]] || { echo "Topic name: small letters, numbers and dashes only"; exit 1; }
[ ! -e "$t" ] || { echo "Topic already exists: $t (read its STATUS.md)"; exit 1; }
info=$(ffprobe -v error -select_streams v:0 -show_entries stream=codec_name,width,height,r_frame_rate:stream_side_data=rotation:format=duration -of default=nw=1 "$v")
[ -n "$info" ] || { echo "Not a video: $v"; exit 1; }
mkdir -p "$t"/{source,projects,main-video/thumbnails/{old-versions,source},shorts,reels}
ext=$(printf %s "${v##*.}" | tr A-Z a-z); o="$t/source/original.$ext"
cp -c "$v" "$o" 2>/dev/null || cp "$v" "$o"
if [ "$ext" = mp4 ]; then cp -c "$o" "$t/source/cut.mp4" 2>/dev/null || cp "$o" "$t/source/cut.mp4"
else ffmpeg -v error -i "$o" -map 0:v:0 -map '0:a:0?' -c:v copy -c:a aac -b:a 256k -movflags +faststart "$t/source/cut.mp4"; fi
cat > "$t/STATUS.md" <<X
# $name

Step: 1 prepare
From: $v

## Brief

## Approved

## Posts
X
echo "Ready: $t"; echo "$info"
