#!/bin/bash
PORT="${1:-8766}"
DIR="$(cd "$(dirname "$0")" && pwd)"

LAN_IP="$(ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null || ifconfig | awk '/inet / && $2 != "127.0.0.1" {print $2; exit}')"

echo "=================================================="
echo "  DEAR UMAI — Local & LAN CMS Server"
echo "=================================================="
echo "  Di Mac ini   : http://localhost:${PORT}/"
echo "  Admin CMS    : http://localhost:${PORT}/admin/"
if [ -n "$LAN_IP" ]; then
  echo "  Device lain  : http://${LAN_IP}:${PORT}/"
  echo "  Mode GTech   : http://${LAN_IP}:${PORT}/?customer=gtech"
  echo "  Admin (HP)   : http://${LAN_IP}:${PORT}/admin/"
else
  echo "  Device lain  : http://<IP-MAC-ANDA>:${PORT}/"
fi
echo "=================================================="
echo "  Upload foto & perubahan CMS otomatis sinkron ke semua device!"
echo "  Tekan Ctrl + C untuk menghentikan server."
echo ""

python3 "$DIR/server.py" "$PORT"
