#!/usr/bin/env bash
# Smoke test for the deployed site. Publishing this portfolio is manual
# (main holds the sources, gh-pages holds the build), so this is the only
# thing that tells you production is actually the build you just made.
set -euo pipefail

B=${BASE_URL:-https://gatoco.github.io}
code() { curl -sS -o /dev/null -w '%{http_code}' "$1"; }
fail() { echo "FAIL: $1" >&2; exit 1; }

html=$(curl -sS "$B/")

[ "$(code "$B/")" = 200 ] || fail "home is not 200"

while IFS= read -r pat; do
  grep -qF "$pat" <<<"$html" || fail "home is missing: $pat"
done <<'PATS'
property="og:image" content="https://gatoco.github.io/og.png"
name="twitter:card" content="summary_large_image"
"@type":"Person"
Lo que he construido
Con qué trabajo
Un ThinkPad de 2011 hace de servidor.
href="/#proyectos"
href="/#stack"
href="/#servidor"
Correo ↗
PATS

grep -qE '<a href="mailto:[^"]+"' <<<"$html" || fail "no mailto link"

[ "$(code "$B/privacy/")" = 200 ] || fail "privacy is not 200"
[ "$(curl -sS -o /dev/null -w '%{content_type}' "$B/og.png")" = "image/png" ] \
  || fail "og.png is not image/png"
[ "$(code "$B/robots.txt")" = 200 ] || fail "robots.txt is not 200"
[ "$(code "$B/sitemap.xml")" = 200 ] || fail "sitemap.xml is not 200"

sitemap=$(curl -sS "$B/sitemap.xml")
for u in "$B/" "$B/privacy/"; do
  grep -qF "<loc>$u</loc>" <<<"$sitemap" || fail "sitemap is missing $u"
done

css=$(grep -oE '/_astro/[^"]+\.css' <<<"$html" | head -1)
[ -n "$css" ] || fail "no stylesheet linked"
[ "$(code "$B$css")" = 200 ] || fail "stylesheet $css is not 200"

echo "ok $B"
