#!/bin/sh
# Выполняется на сервере: sh -s <версия>|back < deploy/server/release.sh
# Переключает сайт на загруженную версию одним движением, хранит пять последних. back — вернуть предыдущую.
set -eu
cd "${ROOT:-/var/www/boxing}"
if [ "$1" = back ]; then
  [ -L previous ] || { echo "вернуться не к чему" >&2; exit 1; }
  target=$(readlink previous)
else
  target=releases/$1
  [ ! -L current ] || ln -sfn "$(readlink current)" previous
fi
[ -f "$target/index.html" ] || { echo "нет $target/index.html" >&2; exit 1; }
ln -sfn "$target" next
mv -T next current
keep=$(readlink previous 2>/dev/null || true)
ls -1d releases/* | sort | head -n -5 | grep -vxF -e "$target" -e "${keep:-$target}" | xargs -r rm -rf --
echo "сайт переключён на $target"
