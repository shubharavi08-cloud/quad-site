#!/usr/bin/env python3
"""Encrypt the AI Assistant course portal for the public repo.
usage: build_ai_course.py PORTAL.html KEYFILE OUT.enc   (KEYFILE = base64 32-byte key; created if missing, never commit it)
The Worker gives the key only to signed-in paid students (KV lesson:nios-ai-assistant:1)."""
import sys, os, base64, re
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
src, keyf, out = sys.argv[1:4]
if not os.path.exists(keyf):
    open(keyf, "w").write(base64.b64encode(os.urandom(32)).decode())
key = base64.b64decode(open(keyf).read().strip())
html = open(src, encoding="utf8").read()
html = re.sub(r'const VIDEOS = \{[^}]*\};', 'const VIDEOS = window.__VIDEOS || {};', html, count=1)  # ids come from the Worker after payment
iv = os.urandom(12)
open(out, "w").write(base64.b64encode(iv + AESGCM(key).encrypt(iv, html.encode("utf8"), None)).decode())
print("ok", len(html), "->", os.path.getsize(out))
