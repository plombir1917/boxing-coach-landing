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
- Фото — `public/img/*.jpg`; для каждого нужны WebP 800 и 1600 px в `public/img/w/`:
  `ffmpeg -i x.jpg -vf "scale='min(800,iw)':-2" -c:v libwebp -quality 78 w/x-800.webp` (и так же 1600).
- Превью ссылки в соцсетях — `public/og.jpg` (1200×630).

## Домен

Адрес сайта задаётся переменной `NUXT_PUBLIC_SITE_URL` (например `https://igor-plaxin.ru`) в настройках
проекта Vercel. Пока её нет, берётся адрес `*.vercel.app`. От неё зависят canonical, превью, robots.txt и sitemap.xml.

## Выкладка

Vercel собирает сайт из ветки `main` автоматически (`vercel.json`).
