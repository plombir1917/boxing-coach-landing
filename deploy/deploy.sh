#!/bin/sh
# Выкладка на боевой сервер.
#   deploy/deploy.sh --build   только собрать и проверить, сервер не нужен
#   deploy/deploy.sh --setup   первый раз: настроить сервер и выложить
#   deploy/deploy.sh           выложить новую версию
# Настройки — deploy/site.conf. На сервере остаются 5 последних версий.
set -eu
cd "$(dirname "$0")/.."
. deploy/site.conf
MODE=${1:-}
OUT=.output/public
die() { echo "СТОП: $*" >&2; exit 1; }
case "$MODE" in ''|--build|--setup) ;; *) die "неизвестный режим $MODE" ;; esac
[ -n "$DOMAIN" ] || die "DOMAIN пуст в deploy/site.conf"
[ "$MODE" = --build ] || [ -n "$SERVER" ] || die "SERVER пуст в deploy/site.conf"

NUXT_PUBLIC_SITE_URL="https://$DOMAIN" NUXT_PUBLIC_METRIKA_ID="$METRIKA_ID" \
NUXT_PUBLIC_YANDEX_VERIFICATION="$YANDEX_VERIFICATION" NUXT_PUBLIC_GOOGLE_VERIFICATION="$GOOGLE_VERIFICATION" \
  npm run generate
node deploy/check.mjs "$OUT" "https://$DOMAIN" || die "сборка не прошла проверку"
[ -n "$METRIKA_ID" ] || echo "ВНИМАНИЕ: METRIKA_ID пуст, сайт соберётся без Метрики"
[ "$MODE" != --build ] || exit 0

H="$SSH_USER@$SERVER"
if [ "$MODE" = --setup ]; then
  scp deploy/Caddyfile "$H:/root/boxing.Caddyfile"
  scp deploy/setup.sh "$H:/root/boxing-setup.sh"
  ssh "$H" sh /root/boxing-setup.sh "$DOMAIN"
fi
R=$(date +%Y%m%d-%H%M%S)
rsync -rlt --chmod=Du=rwx,Dgo=rx,Fu=rw,Fgo=r "$OUT/" "$H:/var/www/boxing/releases/$R/"
# переключение версии одним движением: посетители не видят полусобранный сайт
ssh "$H" "cd /var/www/boxing && ln -sfn releases/$R next && mv -T next current && ls -1d releases/* | sort | head -n -5 | xargs -r rm -rf --"
sleep 2
code=$(curl -s -o /dev/null -m 20 -w '%{http_code}' "https://$DOMAIN/" || true)
[ "$code" = 200 ] || die "файлы выложены, но https://$DOMAIN/ отвечает «$code»: проверить A-запись домена и journalctl -u caddy"
echo "выложено: https://$DOMAIN/ ($R)"
