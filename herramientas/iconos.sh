#!/bin/sh
# Genera los iconos de la app (iconos/*.png) a partir de herramientas/logo.html.
# Necesita Google Chrome y Python con Pillow (pip install pillow).
set -e
cd "$(dirname "$0")/.."
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --virtual-time-budget=8000 --window-size=512,512 --screenshot="$PWD/iconos/icono-512.png" "file://$PWD/herramientas/logo.html" 2>/dev/null
python3 - <<'P'
from PIL import Image
im = Image.open("iconos/icono-512.png").convert("RGB")
im.save("iconos/icono-512.png", optimize=True)
for n, size in [("icono-192", 192), ("apple-touch-icon", 180), ("favicon-32", 32)]:
    im.resize((size, size), Image.LANCZOS).save("iconos/%s.png" % n, optimize=True)
P
ls -la iconos
