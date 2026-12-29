#!/bin/bash
# shot.sh page.html out.png [scale] [3d]   ("3d" = WebGL with transparent background, macOS)
# Set CHROME to choose a browser and SIZE to change the page size.
C=${CHROME:-$(ls -d ~/.cache/hyperframes/chrome/chrome-headless-shell/*/*/chrome-headless-shell 2>/dev/null | head -1)}
C=${C:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}
P=$(cd "$(dirname "$1")" && pwd)/$(basename "$1"); O=$(cd "$(dirname "$2")" && pwd)/$(basename "$2")
G=(); [ "$4" = 3d ] && G=(--use-angle=metal --enable-gpu --ignore-gpu-blocklist --default-background-color=00000000)
"$C" --headless --hide-scrollbars --allow-file-access-from-files "${G[@]}" --window-size=${SIZE:-1280,720} --force-device-scale-factor=${3:-1} --virtual-time-budget=6000 --screenshot="$O" "file://$P" 2>/dev/null
[ -s "$O" ] && ls -l "$O"
