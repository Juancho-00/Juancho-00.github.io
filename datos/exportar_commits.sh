#!/usr/bin/env bash
# Cuenta los commits por día de los repositorios públicos y escribe src/data/commits.json
set -euo pipefail
repos="tripleten-data-science walmart-lakehouse-ml nova-analytics-project sql-data-warehouse
laboratorio-1-derivados laboratorio-2-derivados think-like-a-data-analyst Project-E2E-Credit_Scoring Juancho-00.github.io"
destino="$(cd "$(dirname "$0")/.." && pwd)/src/data/commits.json"
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
for r in $repos; do
  git clone -q --bare --filter=tree:0 "https://github.com/Juancho-00/$r" "$tmp/$r"
  git -C "$tmp/$r" log --all --format=%ad --date=format:%Y-%m-%d >> "$tmp/fechas"
done
{
  printf '{"hasta":"%s","repos":%s,"dias":{' "$(date +%F)" "$(wc -w <<< "$repos")"
  sort "$tmp/fechas" | uniq -c | awk '{printf "%s\"%s\":%d", (NR>1?",":""), $2, $1}'
  printf '}}\n'
} > "$destino"
cat "$destino"
