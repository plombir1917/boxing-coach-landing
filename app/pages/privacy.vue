<script setup lang="ts">
import { site } from '~/data/site'
const { metrikaId } = useRuntimeConfig().public
const { show } = useMetrika()
usePageSeo({
  title: 'Обработка персональных данных — Игорь Плаксин, тренер по боксу',
  description: 'Какие данные обрабатывает сайт тренера по боксу Игоря Плаксина и как отозвать согласие.',
  path: '/privacy',
  noindex: true,
})
</script>
<template>
  <main class="min-h-dvh bg-night text-bone font-body antialiased px-5 md:px-10 py-10 md:py-20">
    <div class="mx-auto max-w-[760px]">
      <a href="/" class="inline-flex items-center min-h-11 text-bone/70 hover:text-bone underline underline-offset-4 decoration-white/30">На главную</a>
      <h1 class="mt-8 font-display font-medium text-[clamp(26px,4.4vw,48px)] leading-[1.1] tracking-[-.03em]">Обработка персональных данных</h1>
      <div class="doc mt-10 text-lg text-bone/80 leading-relaxed">
        <h2>Кто обрабатывает данные</h2>
        <p>{{ site.coach }}, тренер по боксу, {{ site.city }}. Связаться по вопросам данных: <a :href="site.phoneHref">{{ site.phone }}</a> или <a :href="site.telegram">Telegram</a>.</p>
        <h2>Что собирает сайт</h2>
        <p>На сайте нет регистрации и форм: имя, телефон и почту он не запрашивает. Сайт размещён на GitHub Pages (GitHub, Inc., США). При посещении GitHub записывает и хранит IP-адрес для защиты сервиса, по <a href="https://docs.github.com/ru/site-policy/privacy-policies/github-general-privacy-statement">своим правилам</a>. Тренер эти записи не видит.</p>
        <template v-if="metrikaId">
          <h2>Яндекс Метрика</h2>
          <p>С вашего согласия сайт подключает Яндекс Метрику (ООО «ЯНДЕКС», Россия). Она использует cookie и получает IP-адрес, данные о браузере и устройстве, источник перехода, просмотры страниц и нажатия. Цель — понять, как люди находят сайт и чем пользуются. Без согласия Метрика не загружается, а сайт работает так же.</p>
          <p>Согласие можно дать или отозвать в любой момент: <button type="button" @click="show">настройки cookie</button>. Уже сохранённые cookie удаляются в настройках браузера. Правила Яндекса — в его <a href="https://yandex.ru/legal/confidential/">политике конфиденциальности</a>.</p>
        </template>
        <h2>Если вы пишете или звоните</h2>
        <p>Когда вы пишете в Telegram, ВКонтакте или звоните, тренер получает ваше имя, контакт и то, что вы сами расскажете. Эти данные нужны, чтобы ответить и договориться о тренировке. Они не передаются третьим лицам. Сами сервисы обрабатывают данные по своим правилам.</p>
        <h2>Ваши права</h2>
        <p>Вы можете узнать, какие ваши данные есть у тренера, попросить исправить или удалить их, отозвать согласие. Напишите или позвоните по контактам выше. Если на фото на сайте вы или ваш ребёнок и вы хотите его убрать, сообщите — фото снимут.</p>
      </div>
    </div>
  </main>
</template>
<style scoped>
.doc h2 { font-family: var(--font-display); font-weight: 500; font-size: 20px; line-height: 1.3; letter-spacing: -.02em; color: var(--color-bone); margin: 2.25rem 0 .75rem; }
.doc p + p { margin-top: 1rem; }
.doc a, .doc button { text-decoration: underline; text-underline-offset: 4px; text-decoration-color: rgb(255 255 255 / .35); color: var(--color-bone); }
a:focus-visible, button:focus-visible { outline: 2px solid var(--color-bone); outline-offset: 3px; border-radius: 4px; }
</style>
