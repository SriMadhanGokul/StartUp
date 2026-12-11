#!/bin/sh
# usage: render.sh name1 name2 ...
cd "$(dirname "$0")"
for n in "$@"; do
 "/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=2 --window-size=1440,810 --virtual-time-budget=6000 --screenshot="$(cygpath -w "$PWD/images/$n.png")" "file:///$(cygpath -m "$PWD/$n.html")" 2>/dev/null
done
ls -la images
