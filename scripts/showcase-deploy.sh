#!/usr/bin/env bash
# The free build showcase on a public preview address that opens without a login (a static copy of the build in the owner@ hosting account).
# Build first: NEXT_DIST=.next-check npx next build. Then, from the website folder: bash scripts/showcase-deploy.sh
# Never touches bleedai.com. The page tells search engines not to list it, and on this address nothing a visitor sends leaves the page.
set -euo pipefail
OUT="$(cd "$(dirname "$0")/.." && pwd)/.next-check"; P=bleedai-freebuild-preview
DOPPLER=doppler; command -v doppler >/dev/null 2>&1 || DOPPLER="$LOCALAPPDATA/Microsoft/WinGet/Packages/Doppler.doppler_Microsoft.Winget.Source_8wekyb3d8bbwe/doppler.exe"
RUN() { "$DOPPLER" run --project bleedai --config prd_campaign-master -- bash -c "$1" 2>&1 | sed 's/vcp_[A-Za-z0-9]*/[TOKEN]/g'; }
[ -f "$OUT/free-build/index.html" ] || { echo "no .next-check/free-build, build first"; exit 2; }
cd "$OUT"
printf '{"trailingSlash":true,"headers":[{"source":"/(.*)","headers":[{"key":"X-Robots-Tag","value":"noindex, nofollow"}]}]}' > vercel.json
[ -f .vercel/project.json ] || RUN "npx --yes vercel link --yes --project $P --scope owner-5498s-projects --token \"\$VERCEL_TOKEN\"" | tail -2
RUN 'npx --yes vercel deploy --prod --yes --token "$VERCEL_TOKEN" --scope owner-5498s-projects' | grep -E 'Production:|Aliased:|Error|https://' | tail -4
