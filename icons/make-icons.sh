#!/bin/sh
# Vyrobí PNG ikony z icons/icon.svg: vykreslí ji Chrome bez okna, zmenšení a zaoblení udělá Python (Pillow).
set -e
cd "$(dirname "$0")"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
TMP="$(mktemp -d)"
printf '<!DOCTYPE html><html><body style="margin:0"><img src="%s" style="display:block;width:1024px;height:1024px"></body></html>' "file://$PWD/icon.svg" > "$TMP/render.html"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --user-data-dir="$TMP/profile" \
  --window-size=1024,1024 --screenshot="$TMP/icon-1024.png" "file://$TMP/render.html" >/dev/null 2>&1
python3 - "$TMP/icon-1024.png" <<'EOF'
import sys
from PIL import Image, ImageDraw
src = Image.open(sys.argv[1]).convert('RGB').resize((1024, 1024))
def save(img, size, name):
    img.resize((size, size), Image.LANCZOS).save(name, optimize=True)
# celoplošné: maskable pro Android, apple-touch-icon pro iPhone (iOS si rohy zaoblí sám)
save(src, 512, 'maskable-512.png')
save(src, 180, 'apple-touch-icon.png')
# běžné ikony se zaoblenými rohy
mask = Image.new('L', (1024, 1024), 0)
ImageDraw.Draw(mask).rounded_rectangle((0, 0, 1023, 1023), radius=225, fill=255)
rounded = src.copy().convert('RGBA'); rounded.putalpha(mask)
save(rounded, 512, 'icon-512.png')
save(rounded, 192, 'icon-192.png')
EOF
rm -rf "$TMP"
echo "Ikony hotové."
