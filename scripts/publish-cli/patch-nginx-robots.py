#!/usr/bin/env python3
"""
Serve /robots.txt from /var/www/lcs-media/seo/robots.txt, the file scripts/seo/build-robots.js writes (2026-12-24).

It closes the ~208,000 noindex worksheet copies to Googlebot and Bingbot; the reasons and the measurement are in
build-robots.js. When the file is missing, nginx falls back to the hand-written frontend/public/robots.txt through
Next.js, which is what the site served before.

Idempotent; backs up outside sites-enabled/, runs `nginx -t`, restores on failure.
Usage: python3 patch-nginx-robots.py [--dry-run] [--revert]      (--revert = the base file again, at once)
"""
import os
import re
import sys
import shutil
import subprocess
from datetime import datetime

CFG = os.path.realpath("/etc/nginx/sites-enabled/lessoncraftstudio")
OPEN = "    # LCS-ROBOTS (2026-12-24): scripts/publish-cli/patch-nginx-robots.py\n"
CLOSE = "    # /LCS-ROBOTS\n"
BLOCK = OPEN + """    location = /robots.txt {
        root /var/www/lcs-media/seo;
        default_type text/plain;
        add_header Cache-Control "public, max-age=3600";
        try_files /robots.txt @lcs_robots_base;
    }
    location @lcs_robots_base {
        proxy_pass http://nextjs;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
""" + CLOSE


def patch(text, revert=False):
    have = OPEN in text
    if revert:
        if not have:
            return text, "already"
        a = text.index(OPEN)
        b = text.index(CLOSE, a) + len(CLOSE)
        return text[:a] + text[b:], "changed"
    if have:
        return text, "already"
    if re.search(r"location\s*=\s*/robots\.txt", text):
        return text, "another robots.txt location exists"
    # the main server block is the one holding the deck location; `location / {` after it is its catch-all
    deck = text.find("/decks/(.+?)/$ {")
    at = text.find("\n    location / {\n", deck) if deck > 0 else -1
    if at < 0:
        return text, "the catch-all of the main server block was not found"
    return text[:at + 1] + BLOCK + "\n" + text[at + 1:], "changed"


def main():
    revert = "--revert" in sys.argv
    text = open(CFG).read()
    new, state = patch(text, revert)
    print("robots.txt location:", state)
    if state == "already":
        return
    if state != "changed":
        sys.exit(1)
    if "--dry-run" in sys.argv:
        return
    bk = f"/root/lcs-nginx-backup-robots-{datetime.now():%Y%m%d-%H%M%S}.conf"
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
