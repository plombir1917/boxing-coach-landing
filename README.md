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
- Страница `/privacy` описывает, что записывает хостинг: при его смене текст поправить.

## Выкладка

GitHub Pages через GitHub Actions (`.github/workflows/site.yml`): каждый пуш собирает и проверяет сайт, пуш в
`main` ещё и публикует. Пока `DOMAIN` в `deploy/site.conf` пуст, публикации нет. Собрать у себя — `deploy/build.sh`.

Запуск на домене:

1. GitHub, Settings → Pages: Source — GitHub Actions, Custom domain — домен. Сделать это до записей DNS,
   иначе домен может занять чужой сайт на Pages.
2. DNS: A-записи `@` на 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153; `www` — CNAME на
   `plombir1917.github.io`.
3. Вписать `DOMAIN` в `deploy/site.conf`, запушить в `main`. Когда выпустится сертификат, включить Enforce HTTPS.
4. Открыть сайт из России без VPN, с мобильного и домашнего интернета.
5. `METRIKA_ID` и коды подтверждения — в `deploy/site.conf`; сайт и `/sitemap.xml` — в Вебмастер (регион Липецк)
   и Search Console.

Откат: `git revert` и пуш, либо в Actions перезапустить прежнюю удачную публикацию.

Запасной вариант, если Pages перестанет открываться, — свой сервер, заготовки в `deploy/server`: настройки Caddy,
переключение версий и `github-actions.yml` (заменить им `site.yml`). На сервере не запускались.

## Черновик

Vercel, проект boxing-plaxin: https://boxing-plaxin.vercel.app
Собирается из ветки `main` автоматически (`vercel.json`).
