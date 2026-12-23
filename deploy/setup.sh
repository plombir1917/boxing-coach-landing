#!/bin/sh
# Первая настройка сервера (Ubuntu 24.04, root). Запускает deploy.sh --setup; повторный запуск безопасен.
# Пароли и настройки SSH не меняет.
set -eu
DOMAIN=$1
export DEBIAN_FRONTEND=noninteractive
apt-get update -q
apt-get install -y -q caddy rsync ufw unattended-upgrades
mkdir -p /var/www/boxing/releases
# порт SSH берём из настроек сервера: если он не 22, фаервол не должен отрезать вход
for p in $(sshd -T | awk '$1=="port"{print $2}'); do ufw allow "$p/tcp"; done
ufw allow 80/tcp
ufw allow 443
ufw --force enable
printf 'APT::Periodic::Update-Package-Lists "1";\nAPT::Periodic::Unattended-Upgrade "1";\n' > /etc/apt/apt.conf.d/20auto-upgrades
sed "s/__DOMAIN__/$DOMAIN/g" /root/boxing.Caddyfile > /etc/caddy/Caddyfile.new
caddy validate --adapter caddyfile --config /etc/caddy/Caddyfile.new
# validate создаёт файл журнала от root, а Caddy работает под своим пользователем
chown -R caddy:caddy /var/log/caddy
mv /etc/caddy/Caddyfile.new /etc/caddy/Caddyfile
systemctl enable --now caddy
systemctl reload caddy
echo "сервер готов"
