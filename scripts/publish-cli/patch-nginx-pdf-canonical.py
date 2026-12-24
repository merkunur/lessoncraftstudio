#!/usr/bin/env python3
"""
The printable PDF of a worksheet names its page as the original; a printable without a page for search is noindex (2026-12-24).
Reasons and the table: scripts/seo/build-pdf-canonical.js (writes /etc/nginx/pdf-canonical.map, renewed hourly by
refresh-deck-noindex-exempt.sh). Replaces the $pdf_canary_robots test of the summer in the two printable locations.

Idempotent; backs up outside sites-enabled/, runs `nginx -t`, restores on failure.
Usage: python3 patch-nginx-pdf-canonical.py [--dry-run] [--revert]
"""
import os
import sys
import shutil
import subprocess
from datetime import datetime

CFG = os.path.realpath("/etc/nginx/sites-enabled/lessoncraftstudio")
MAP = "/etc/nginx/pdf-canonical.map"
MIN_LINES = 30000
OLD = "        add_header X-Robots-Tag $pdf_canary_robots always;\n"
NEW = "        add_header X-Robots-Tag $pdf_robots always;\n        add_header Link $pdf_canonical;\n"
OPEN = "# LCS-PDF-CANONICAL (2026-12-24): scripts/publish-cli/patch-nginx-pdf-canonical.py\n"
CLOSE = "# /LCS-PDF-CANONICAL\n"
BLOCK = OPEN + """map $uri $pdf_canonical {
    default "";
    include /etc/nginx/pdf-canonical.map;
}
map $pdf_canonical $pdf_robots {
    default "";
    "" "noindex";
}
""" + CLOSE
ANCHOR = "map $uri $pdf_canary_robots {\n"


def patch(text, revert=False):
    have = OPEN in text
    if revert:
        if not have:
            return text, "already"
        a = text.index(OPEN)
        b = text.index(CLOSE, a) + len(CLOSE)
        return (text[:a] + text[b:]).replace(NEW, OLD), "changed"
    if have:
        return text, "already"
    if text.count(ANCHOR) != 1 or text.count(OLD) != 2:
        return text, "the two printable locations or the old map were not found as expected"
    return text.replace(ANCHOR, BLOCK + ANCHOR).replace(OLD, NEW), "changed"


def main():
    revert = "--revert" in sys.argv
    if not revert and (not os.path.exists(MAP) or sum(1 for _ in open(MAP)) < MIN_LINES):
        print("NOT PATCHED: " + MAP + " is missing or short; run build-pdf-canonical.js --out=" + MAP)
        sys.exit(1)
    text = open(CFG).read()
    new, state = patch(text, revert)
    print("PDF original address:", state)
    if state == "already":
        return
    if state != "changed":
        sys.exit(1)
    if "--dry-run" in sys.argv:
        return
    bk = f"/root/lcs-nginx-backup-pdf-canonical-{datetime.now():%Y%m%d-%H%M%S}.conf"
    shutil.copy(CFG, bk)
    print("backup:", bk)
    with open(CFG, "w") as f:
        f.write(new)
    test = subprocess.run(["nginx", "-t"], capture_output=True, text=True)
    sys.stderr.write(test.stderr)
    if test.returncode != 0:
        shutil.copy(bk, CFG)
        print("nginx -t FAILED -> restored backup; no reload.")
        sys.exit(1)
    subprocess.run(["systemctl", "reload", "nginx"], check=True)
    print("reloaded nginx.")


if __name__ == "__main__":
    main()
