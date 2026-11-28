#!/usr/bin/env python3
"""
Dear Umai — Lightweight Static + CMS API Server (Zero External Dependencies)
Endpoints:
  GET  /api/store   -> Read products & categories from data/store.json
  POST /api/store   -> Save products & categories to data/store.json
  POST /api/upload  -> Upload product image directly into assets/products/
"""

import base64
import json
import os
import re
import sys
import time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
STORE_FILE = DATA_DIR / "store.json"
PRODUCTS_IMG_DIR = BASE_DIR / "assets" / "products"

MAX_UPLOAD_BYTES = 10 * 1024 * 1024  # 10 MB


def sanitize_filename(name: str, default_ext: str = ".jpg") -> str:
    stem = Path(name).stem if name else f"product-{int(time.time())}"
    ext = Path(name).suffix.lower() if name else default_ext
    if ext not in (".jpg", ".jpeg", ".png", ".webp"):
        ext = default_ext
    safe_stem = re.sub(r"[^a-zA-Z0-9_-]+", "-", stem).strip("-").lower()
    if not safe_stem:
        safe_stem = f"product-{int(time.time())}"
    return f"{safe_stem}{ext}"


def prune_unused_product_images(store_body):
    """Remove any files in assets/products/ not referenced by products, socials, or payments."""
    if not isinstance(store_body, dict) or not PRODUCTS_IMG_DIR.exists():
        return []

    used_filenames = set()
    def collect(path_val):
        img = str(path_val or "").strip()
        if img.startswith("assets/products/"):
            used_filenames.add(Path(img).name)

    for item in store_body.get("products") or []:
        if isinstance(item, dict):
            collect(item.get("image"))
    for s in store_body.get("socials") or []:
        if isinstance(s, dict):
            collect(s.get("logoImage"))
    for pay in store_body.get("payments") or []:
        if isinstance(pay, dict):
            collect(pay.get("logoImage"))
            collect(pay.get("qrisImage"))
    for g in store_body.get("gallery") or []:
        if isinstance(g, dict):
            collect(g.get("image"))

    removed = []
    for entry in PRODUCTS_IMG_DIR.iterdir():
        if not entry.is_file() or entry.name.startswith("."):
            continue
        if entry.name not in used_filenames:
            try:
                entry.unlink()
                removed.append(entry.name)
            except OSError:
                pass
    return removed


class DearUmaiHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def end_headers(self):
        # Prevent stale caching on API responses
        if self.path.startswith("/api/"):
            self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def _send_json(self, status: int, payload: dict):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _read_json_body(self):
        length = int(self.headers.get("Content-Length", "0"))
        if length <= 0 or length > MAX_UPLOAD_BYTES * 2:
            return None
        raw = self.rfile.read(length)
        return json.loads(raw.decode("utf-8"))

    def do_GET(self):
        if self.path.split("?")[0] == "/api/store":
            if STORE_FILE.exists():
                try:
                    data = json.loads(STORE_FILE.read_text(encoding="utf-8"))
                    self._send_json(200, {"ok": True, "data": data})
                    return
                except Exception as exc:
                    self._send_json(500, {"ok": False, "error": str(exc)})
                    return
            self._send_json(200, {"ok": True, "data": None})
            return

        super().do_GET()

    def do_POST(self):
        route = self.path.split("?")[0]

        if route == "/api/store":
            try:
                body = self._read_json_body()
                if not isinstance(body, dict):
                    self._send_json(400, {"ok": False, "error": "Invalid JSON body"})
                    return
                DATA_DIR.mkdir(parents=True, exist_ok=True)
                STORE_FILE.write_text(
                    json.dumps(body, ensure_ascii=False, indent=2),
                    encoding="utf-8",
                )
                removed = prune_unused_product_images(body)
                self._send_json(200, {"ok": True, "removedImages": removed})
            except Exception as exc:
                self._send_json(500, {"ok": False, "error": str(exc)})
            return

        if route == "/api/upload":
            try:
                body = self._read_json_body()
                if not isinstance(body, dict) or not body.get("dataUrl"):
                    self._send_json(400, {"ok": False, "error": "Missing image dataUrl"})
                    return

                data_url = str(body["dataUrl"])
                match = re.match(r"^data:image/(jpeg|jpg|png|webp);base64,(.+)$", data_url, re.IGNORECASE)
                if not match:
                    self._send_json(400, {"ok": False, "error": "Format gambar harus JPG, PNG, atau WebP"})
                    return

                mime_ext = match.group(1).lower()
                default_ext = ".jpg" if mime_ext in ("jpeg", "jpg") else f".{mime_ext}"
                binary = base64.b64decode(match.group(2))
                if len(binary) > MAX_UPLOAD_BYTES:
                    self._send_json(413, {"ok": False, "error": "Ukuran gambar maksimal 10 MB"})
                    return

                filename = sanitize_filename(str(body.get("filename", "")), default_ext)
                PRODUCTS_IMG_DIR.mkdir(parents=True, exist_ok=True)
                target = PRODUCTS_IMG_DIR / filename

                # Avoid silently overwriting an unrelated file with the exact same name unless requested
                if target.exists() and not body.get("overwrite", True):
                    stem = target.stem
                    filename = f"{stem}-{int(time.time())}{target.suffix}"
                    target = PRODUCTS_IMG_DIR / filename

                target.write_bytes(binary)
                rel_path = f"assets/products/{filename}"
                self._send_json(200, {"ok": True, "filename": filename, "path": rel_path})
            except Exception as exc:
                self._send_json(500, {"ok": False, "error": str(exc)})
            return

        self._send_json(404, {"ok": False, "error": "Not found"})


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8766
    server = ThreadingHTTPServer(("0.0.0.0", port), DearUmaiHandler)
    print(f"Serving Dear Umai (Static + CMS API) on http://0.0.0.0:{port}/")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
