# Сайт Игоря Плаксина, тренера по боксу (Липецк)

Nuxt 4 + Tailwind 4, статическая сборка.

```sh
npm install
npm run dev        # http://localhost:3000
npm run generate   # статический сайт в .output/public
```

## Где что править

- Тексты, цены, расписание, вопросы, контакты, список фото — `app/data/site.ts`.
- Страница — `app/pages/index.vue`, цвета и шрифты — `app/assets/css/main.css`.
- Фото: исходники — `photos-src/*.jpg`. После добавления или замены запустить `scripts/grade.sh`:
  он приводит все фото к одной тёплой цветокоррекции и кладёт jpg и WebP 800/1200/1600 в `public/img/`.
  Список фото галереи и их кадрирование (`pos`) — в `app/data/site.ts`.
- Первый экран: `photos-src/hero-plate.png` (зал без тренера) и `hero-fg.png` (тренер с грушей на
  прозрачном фоне) — слои для анимации глубины, `hero-bg.jpg` — их сложение. После `grade.sh`
  запустить `scripts/layers.sh`.
- Фото кешируются у посетителей на 30 дней: после `grade.sh` увеличить `v` в `app/components/Photo.vue`.
- Превью ссылки в соцсетях — `public/og.jpg` (1200×630).

## Домен

Адрес сайта — `siteUrl` в `nuxt.config.ts` (сейчас https://boxing-plaxin.vercel.app). Когда будет домен,
поменять его там. От него зависят canonical, превью, robots.txt и sitemap.xml.

## Выкладка

Vercel собирает сайт из ветки `main` автоматически (`vercel.json`).
