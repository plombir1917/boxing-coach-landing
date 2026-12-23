# Сайт Игоря Плаксина, тренера по боксу (Липецк)

Nuxt 4 + Tailwind 4, статическая сборка.

```sh
npm install
npm run dev        # http://localhost:3000
npm run generate   # статический сайт в .output/public
```

## Где что править

- Тексты, вопросы, контакты, список фото — `app/data/site.ts`.
- Страница — `app/pages/index.vue`, цвета и шрифты — `app/assets/css/main.css`.
- Фото: исходники — `photos-src/*.jpg`. После добавления или замены запустить `scripts/grade.sh`:
  он приводит все фото к одной тёплой цветокоррекции и кладёт jpg и WebP 800/1200/1600 в `public/img/`.
  Список фото галереи и их кадрирование (`pos`) — в `app/data/site.ts`.
- Первый экран: `photos-src/hero-plate.png` (зал без тренера) и `hero-fg.png` (тренер с грушей на
  прозрачном фоне) — слои для анимации глубины, `hero-bg.jpg` — их сложение. После `grade.sh`
  запустить `scripts/layers.sh`.
- Фото кешируются у посетителей на 30 дней: после `grade.sh` увеличить `v` в `app/components/Photo.vue`.
- Превью ссылки в соцсетях — `public/og.jpg` (1200×630).

## Поиск и Метрика

- Заголовок и описание — в `app/pages/index.vue`, общие теги — `app/composables/usePageSeo.ts`,
  разметка schema.org — `app/utils/schema.ts` (берёт данные из `site.ts`).
- Школа № 50 на странице не упоминается (решение владельца), только в ссылке на карту: `mapQuery`.
  `deploy/check.mjs` это проверяет.
- Сборка с адресом vercel.app закрыта от поиска, чтобы не быть дублем боевого сайта.
- Метрика (`app/composables/useMetrika.ts`) грузится только после согласия. Без номера счётчика нет
  ни её, ни плашки. Цели в Метрике — тип «JavaScript-событие»: `telegram`, `phone`, `map`, `vk`.
- Страница `/privacy`. Срок хранения журнала (30 дней) должен совпадать с `roll_keep_for` в `deploy/Caddyfile`.

## Запуск на своём сервере

1. Домен: A-записи `@` и `www` на IP сервера (Ubuntu 24.04, вход по SSH-ключу).
2. Заполнить `deploy/site.conf`: `SERVER`, `METRIKA_ID`, коды Вебмастера и Search Console (можно позже).
3. `deploy/deploy.sh --setup` — ставит Caddy (HTTPS сам), фаервол, автообновления и выкладывает сайт.
4. Дальше каждая новая версия — `deploy/deploy.sh`. Только собрать и проверить — `deploy/deploy.sh --build`.
5. После запуска: подтвердить сайт в Вебмастере и Search Console, добавить `/sitemap.xml`, в Вебмастере
   указать регион Липецк и связать с Метрикой.

Откат: на сервере в `/var/www/boxing` переключить `current` на прежнюю папку из `releases/`.

## Черновик

Vercel, проект boxing-plaxin: https://boxing-plaxin.vercel.app
Собирается из ветки `main` автоматически (`vercel.json`).
