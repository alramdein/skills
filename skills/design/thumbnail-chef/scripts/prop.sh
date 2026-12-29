#!/bin/bash
# prop.sh lock|vault out.png   renders a 3D prop from props/
O=$(cd "$(dirname "$2")" && pwd)/$(basename "$2"); cd "$(dirname "$0")/props" || exit 1
[ -d node_modules/three ] || npm install --silent
# aliases keep esbuild working when a parent folder has a Yarn .pnp.cjs
node_modules/.bin/esbuild "$1.js" --bundle --format=esm --outfile="$1.out.js" --log-level=error --alias:three/examples="$PWD/node_modules/three/examples" --alias:three="$PWD/node_modules/three/build/three.module.js" || exit 1
[ "$1" = lock ] && export SIZE=900,1040
../shot.sh "$1.html" "$O" 2 3d
