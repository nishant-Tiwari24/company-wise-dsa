#!/usr/bin/env bash
# Build this repo's website as static files and publish it to Vercel (free Hobby plan).
#   npm run deploy               # production
#   PREVIEW=1 npm run deploy     # preview URL only
# First time: npx vercel login
set -euo pipefail
cd "$(dirname "$0")/.."
REPO="$(node -p 'require("./site.json").repo')"
[[ -d node_modules ]] || npm ci
npm run build

# Static hosts need an explicit type for the extensionless favicon and social image.
cat > out/vercel.json <<'JSON'
{
  "headers": [
    { "source": "/icon", "headers": [{ "key": "Content-Type", "value": "image/png" }, { "key": "Cache-Control", "value": "public, max-age=86400" }] },
    { "source": "/opengraph-image", "headers": [{ "key": "Content-Type", "value": "image/png" }, { "key": "Cache-Control", "value": "public, max-age=86400" }] }
  ]
}
JSON

args=(deploy --yes --archive=tgz --project "nishant-$REPO")
[[ "${PREVIEW:-0}" == "1" ]] || args+=(--prod)
cd out && npx -y vercel@latest "${args[@]}"
