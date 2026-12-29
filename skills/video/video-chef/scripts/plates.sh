#!/bin/bash
# plates.sh FILM PROJECT START END [CROP]  -> assets/me.mp4 (full-screen film + voice) and assets/cut.webm (person only), 2134x1920
# Needs PROJECT/source/matte.mkv from person.py, made with the same crop and times.
set -e
A="$1"; P="$2"; s=$3; C=${5:-1200:1080:380:0}; d=$(python3 -I -c "print(round($4-$3,3))"); mkdir -p "$P/assets"
N="crop=$C,hqdn3d=0:5:0:12"   # evens out colour patches from the phone recording, leaves detail alone
Z="scale=2134:1920:flags=lanczos,unsharp=5:5:0.7:3:3:0"
ffmpeg -v error -y -ss $s -i "$A" -t $d -vf "$N,$Z" -af "afade=t=in:d=0.02,afade=t=out:st=$(python3 -I -c "print($d-.03)"):d=0.03" -c:v libx264 -preset fast -crf 15 -g 15 -pix_fmt yuv420p -c:a aac -b:a 192k "$P/assets/me.mp4"
ffmpeg -v error -y -ss $s -i "$A" -i "$P/source/matte.mkv" -t $d -filter_complex "[0:v]$N,$Z,format=yuv420p[c];[1:v]scale=2134:1920:flags=bicubic,format=gray[m];[c][m]alphamerge" -c:v libvpx-vp9 -pix_fmt yuva420p -crf 20 -b:v 0 -deadline realtime -cpu-used 6 -row-mt 1 -g 15 -an "$P/assets/cut.webm"
for f in me.mp4 cut.webm; do ffprobe -v error -select_streams v -show_entries stream=width,height:format=duration -of csv=p=0 "$P/assets/$f"; done
