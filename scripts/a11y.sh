#!/usr/bin/env bash
# Corre axe-core y pa11y contra cada ruta del build servido con `npm run preview`.
# Uso: CHROMEDRIVER=/ruta/a/chromedriver scripts/a11y.sh <carpeta-salida> [base-url]
set -u
OUT="${1:-informes/crudo}"
BASE="${2:-http://localhost:4173}"
mkdir -p "$OUT"
RUTAS=(/ /marco /roles /roles/product-owner /roles/developers /roles/scrum-master /agentes /como-se-usa /instalacion /no-existe)
for tema in claro oscuro; do
  URLS=()
  for r in "${RUTAS[@]}"; do URLS+=("$BASE$r?tema=$tema"); done
  npx @axe-core/cli "${URLS[@]}" ${CHROMEDRIVER:+--chromedriver-path "$CHROMEDRIVER"} \
    --load-delay 1000 --save "axe-$tema.json" --dir "$OUT" > "$OUT/axe-$tema.txt" 2>&1
  for r in "${RUTAS[@]}"; do
    nombre=$(echo "$r" | sed 's#^/$#inicio#; s#^/##; s#/#_#g')
    npx pa11y --standard WCAG2AA --runner axe --runner htmlcs --include-warnings --reporter json \
      "$BASE$r?tema=$tema" > "$OUT/pa11y-$tema-$nombre.json" 2> "$OUT/pa11y-$tema-$nombre.err"
    echo "pa11y $tema $r -> exit $?"
  done
done
