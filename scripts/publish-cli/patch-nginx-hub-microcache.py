#!/usr/bin/env python3
"""
patch-nginx-hub-microcache.py — an ORIGIN cache for the SSR hub location (2026-12-07).

Why: the big topic hubs (/fi/topic/esiopetus, /de/topic/kindergarten, /no/topic/barnehage-5-7-ar …) take 4-5 s to
render, and every request rendered afresh: the only cache was Cloudflare's 300 s per edge, and Googlebot arrives
through many edges, so it measured 4-5 s on them (nginx logs, 2026-12-06/07). These pages already declare
`Cache-Control: public, max-age=300` (patch-nginx-hub-cache.py; anonymous renders verified byte-identical, no
cookie/session read — the root layout reads only the path-derived x-locale header). This patch caches the same
responses at the origin for the same 300 s:
  - key = scheme + host + request URI (incl. query: facets, pages, `_rsc`) + the RSC / router headers Next varies on;
  - a request carrying a login cookie (next-auth / authjs session token) BYPASSES the cache and is never stored;
  - a response with Set-Cookie is never stored (nginx default);
  - stale-while-revalidate: a visitor gets the cached copy while one request re-renders in the background.

2026-12-31: answers 301, 308, 404 and 410 are kept for 60 s. Before that only a 200 was stored, so a page that became
a redirect (a merger) or was removed kept answering with its OLD copy: the background request got a 308, nginx could
not store it, and the stale copy lived on until nobody had asked for it for two hours. A redirect of the site carries
the locale cookie twice, which the cookie map now knows.

  python3 patch-nginx-hub-microcache.py            apply (backup, nginx -t, reload); idempotent
  python3 patch-nginx-hub-microcache.py --check    exit 1 when not installed
"""
import os, shutil, subprocess, sys, time

SITE = '/etc/nginx/sites-enabled/lessoncraftstudio'
CONF = '/etc/nginx/conf.d/lcs-hub-microcache.conf'
MARK = '# hub micro-cache (2026-12-07, patch-nginx-hub-microcache.py)'
ANCHOR = 'location ~ "^/[a-z]{2}(?:/(?:topic|activities|tools|standards|worksheet-makers|units|sub-plans|curriculum|schools|assessments)(?:/.*)?|/worksheets)?$" {'

CONF_BODY = """%s
proxy_cache_path /var/cache/nginx/lcs-hubs levels=1:2 keys_zone=lcshubs:50m max_size=2g inactive=2h use_temp_path=off;
""" % MARK

VALID_OK = '        proxy_cache_valid 200 300s;\n'
VALID_GONE = '        proxy_cache_valid 301 308 404 410 60s;\n'
COOKIE_ONCE = '    "~^NEXT_LOCALE=[a-z]{2}; Path=/; Expires=[^;]+; Max-Age=86400; SameSite=lax$" 0;\n'
COOKIE_TWICE = ('    "~^NEXT_LOCALE=[a-z]{2}; Path=/; Expires=[^;]+; Max-Age=86400; SameSite=lax, '
                'NEXT_LOCALE=[a-z]{2}; Path=/; Expires=[^;]+; SameSite=lax$" 0;\n')

# The map goes into the SITE file after its first line (map_hash_max_size): a map read before that line makes
# nginx -t fail with "map_hash_max_size directive is duplicate" (conf.d is included first; CLAUDE.md section 32).
MAP_BODY = """%s
map $http_cookie $lcs_hub_nocache {
    default 0;
    "~*(next-auth\\.session-token|authjs\\.session-token)" 1;
}
# The middleware sets NEXT_LOCALE=<the path's locale> on every response: the same for every visitor of the URL, so a
# cached copy may replay it (proxy_ignore_headers Set-Cookie). ANY other cookie (a per-visitor one, now or later)
# keeps the response out of the cache: with two Set-Cookie headers the variable holds both joined, which the anchored
# pattern below does not match, so the default (no cache) applies.
map $upstream_http_set_cookie $lcs_hub_cookie_nocache {
    default 1;
    "" 0;
    "~^NEXT_LOCALE=[a-z]{2}; Path=/; Expires=[^;]+; Max-Age=86400; SameSite=lax$" 0;
%s}
""" % (MARK, COOKIE_TWICE)

BLOCK = """        %s
        proxy_cache lcshubs;
        proxy_cache_key "$scheme$host$request_uri|$http_rsc|$http_next_router_prefetch|$http_next_router_state_tree|$http_next_url";
        proxy_cache_valid 200 300s;
%s        proxy_cache_bypass $lcs_hub_nocache;
        proxy_no_cache $lcs_hub_nocache;
        proxy_cache_use_stale updating error timeout http_500 http_502 http_503 http_504;
        proxy_cache_background_update on;
        proxy_cache_lock on;
        proxy_cache_lock_timeout 10s;
        proxy_no_cache $lcs_hub_cookie_nocache;
        proxy_ignore_headers Cache-Control Expires Set-Cookie;
        add_header X-LCS-Hub-Cache $upstream_cache_status always;
""" % (MARK, VALID_GONE)


def installed(site):
    return MARK in site and os.path.exists(CONF) and MARK in open(CONF).read()


def complete(site):
    return VALID_GONE in site and COOKIE_TWICE in site


def upgrade(site):
    """An installed cache of before 2026-12-31 gets the two new lines (see the head of this file)."""
    for old, new in ((VALID_OK, VALID_GONE), (COOKIE_ONCE, COOKIE_TWICE)):
        if new in site:
            continue
        if site.count(old) != 1:
            sys.exit('line found %d times (want 1): %s' % (site.count(old), old.strip()))
        site = site.replace(old, old + new)
    backup = '/root/nginx-backup-hubcache-%s' % time.strftime('%Y%m%dT%H%M%S')
    shutil.copy2(SITE, backup)
    open(SITE, 'w').write(site)
    t = subprocess.run(['nginx', '-t'], capture_output=True, text=True)
    if t.returncode != 0:
        shutil.copy2(backup, SITE)
        sys.exit('nginx -t FAILED, restored:\n' + t.stderr)
    subprocess.check_call(['systemctl', 'reload', 'nginx'])
    print('hub micro-cache: redirects and removed pages are kept for 60 s now (backup %s)' % backup)


def main():
    site = open(SITE).read()
    if '--check' in sys.argv:
        ok = installed(site) and complete(site)
        print('hub micro-cache: ' + ('installed' if ok else 'NOT installed'))
        sys.exit(0 if ok else 1)
    if installed(site) and not complete(site):
        return upgrade(site)
    if installed(site):
        print('hub micro-cache: already installed (0 changes)')
        return
    if site.count(ANCHOR) != 1:
        sys.exit('anchor location found %d times (want 1)' % site.count(ANCHOR))
    start = site.index(ANCHOR)
    # insert inside THIS block, right after its proxy_pass line (anchored on the block, not the first match in the file)
    pp = site.index('proxy_pass http://nextjs;\n', start)
    end_of_block = site.index('\n    }\n', start)
    if pp > end_of_block:
        sys.exit('proxy_pass not inside the hub block')
    pp_end = pp + len('proxy_pass http://nextjs;\n')
    new_site = site[:pp_end] + BLOCK + site[pp_end:]
    # before the first existing top-level map (all map_hash_* settings sit above it)
    first_map = new_site.find('\nmap ')
    if first_map < 0 or 'map_hash_bucket_size' not in new_site[:first_map]:
        sys.exit('no top-level map after the map_hash_* settings; place the map by hand')
    new_site = new_site[:first_map + 1] + MAP_BODY + new_site[first_map + 1:]
    stamp = time.strftime('%Y%m%dT%H%M%S')
    backup = '/root/nginx-backup-hubcache-%s' % stamp
    shutil.copy2(SITE, backup)
    had_conf = os.path.exists(CONF)
    os.makedirs('/var/cache/nginx/lcs-hubs', exist_ok=True)
    subprocess.call(['chown', 'www-data:www-data', '/var/cache/nginx/lcs-hubs'])
    open(CONF, 'w').write(CONF_BODY)
    open(SITE, 'w').write(new_site)
    t = subprocess.run(['nginx', '-t'], capture_output=True, text=True)
    if t.returncode != 0:
        shutil.copy2(backup, SITE)
        if not had_conf:
            os.remove(CONF)
        sys.exit('nginx -t FAILED, restored:\n' + t.stderr)
    subprocess.check_call(['systemctl', 'reload', 'nginx'])
    print('hub micro-cache: installed (backup %s)' % backup)


if __name__ == '__main__':
    main()
