# Tools

Needs `ffmpeg`, Node, Python with `numpy` and `Pillow`, and Chrome. Written for macOS. Paths are relative to the skill folder.

- `python scripts/scan.py VIDEO START SECONDS` prints `time,sharpness` for the area where the face usually is (a 1000x760 crop at x=420 of a 1080p frame; edit it for other framing).
- `scripts/shot.sh page.html out.png [scale] [3d]` screenshots a page. `3d` turns on WebGL with a transparent background.
- `scripts/prop.sh lock|vault out.png` renders a 3D prop: a broken gold padlock or a steel vault door. Add new ones in `scripts/props/`.
- AI sharpening: [Real-ESRGAN ncnn](https://github.com/xinntao/Real-ESRGAN/releases), `realesrgan-ncnn-vulkan -i in.png -o out.png -n realesrgan-x4plus -s 4`. A 1200x1080 crop takes about a minute on an M1.
- Cut out a person: `npx hyperframes remove-background in.png -o out.png`, or any background remover.
- Public-domain photos: [Wikimedia Commons](https://commons.wikimedia.org). Check the licence on each file's page.
