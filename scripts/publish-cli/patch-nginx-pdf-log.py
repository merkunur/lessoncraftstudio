#!/usr/bin/env python3
"""
Record PDF requests in the server log (2026-12-24). `access_log off` in the PDF locations hid that 44 % of Googlebot's
requests were PDFs; the daily SEO watch (scripts/seo/seo-watch.js) can only judge what is recorded.
Idempotent; backs up outside sites-enabled/, runs `nginx -t`, restores on failure.   python3 patch-nginx-pdf-log.py [--dry-run]
"""
import os, re, shutil, subprocess, sys
from datetime import datetime

CFG = os.path.realpath("/etc/nginx/sites-enabled/lessoncraftstudio")
text = open(CFG).read()
parts = re.split(r"(?m)^(?=    location )", text)
n = 0
for i, p in enumerate(parts):
    head = p.split("\n", 1)[0]
    if "/decks/" in head and head.rstrip().endswith(".pdf$ {") or ("/decks/" in head and "\\.pdf)$ {" in head):
        parts[i], k = re.subn(r"(?m)^        access_log off;$", "        # LCS-PDF-LOG (2026-12-24): recorded for the SEO watch", p)
        n += k
print("PDF locations now recorded:", n)
if not n or "--dry-run" in sys.argv:
    sys.exit(0)
bk = f"/root/lcs-nginx-backup-pdf-log-{datetime.now():%Y%m%d-%H%M%S}.conf"
shutil.copy(CFG, bk)
open(CFG, "w").write("".join(parts))
if subprocess.run(["nginx", "-t"], capture_output=True).returncode:
    shutil.copy(bk, CFG)
    sys.exit("nginx -t FAILED -> restored " + bk)
subprocess.run(["systemctl", "reload", "nginx"], check=True)
print("reloaded; backup:", bk)
