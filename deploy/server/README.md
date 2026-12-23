# Свой сервер (запасной вариант)

Нужны: пользователь `deploy` без sudo, владелец `/var/www/boxing` с папкой `releases`; его ключ в
`authorized_keys` с пометкой `restrict`; Caddy с `Caddyfile` (`__DOMAIN__` заменить на домен).
Если на сервере работает VPN, порт 443 может быть занят, а фаервол скриптами не трогать.

Секреты GitHub в окружении `production` (только ветка `main`): `DEPLOY_HOST`, `DEPLOY_KEY`, `DEPLOY_KNOWN_HOSTS`.
