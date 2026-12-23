#!/bin/sh
# Сборка и проверка боевой версии. Одинаково работает в CI и на своём компьютере.
set -eu
cd "$(dirname "$0")/.."
. deploy/site.conf
SITE="https://${DOMAIN:-example.ru}"
NUXT_PUBLIC_SITE_URL="$SITE" NUXT_PUBLIC_METRIKA_ID="$METRIKA_ID" \
NUXT_PUBLIC_YANDEX_VERIFICATION="$YANDEX_VERIFICATION" NUXT_PUBLIC_GOOGLE_VERIFICATION="$GOOGLE_VERIFICATION" \
  npm run generate
node deploy/check.mjs .output/public "$SITE"
[ -n "$METRIKA_ID" ] || echo "ВНИМАНИЕ: METRIKA_ID пуст, сайт собран без Метрики"
