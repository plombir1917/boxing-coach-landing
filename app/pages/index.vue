<script setup lang="ts">
import { ArrowRight, ArrowDown, Phone, Send, MapPin, Plus, Menu, X } from 'lucide-vue-next'
import { site } from '~/data/site'

const siteUrl = useRuntimeConfig().public.siteUrl as string
const title = 'Игорь Плаксин — тренер по боксу в Липецке'
const description = 'Бокс в Липецке: персональные тренировки, группы для взрослых и детей. Тренер Игорь Плаксин. Запишитесь на пробную тренировку.'
useSeoMeta({
  title,
  description,
  themeColor: '#0c0c0d',
  ogType: 'website',
  ogLocale: 'ru_RU',
  ogSiteName: 'Игорь Плаксин — тренер по боксу',
  ogTitle: title,
  ogDescription: description,
  ogUrl: siteUrl,
  ogImage: `${siteUrl}/og.jpg`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  twitterCard: 'summary_large_image',
})
useHead({
  link: [
    { rel: 'canonical', href: siteUrl + '/' },
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96x96.png' },
    { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
    { rel: 'manifest', href: '/site.webmanifest' },
  ],
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'SportsActivityLocation',
      name: 'Бокс с Игорем Плаксиным',
      description,
      url: siteUrl,
      image: `${siteUrl}/og.jpg`,
      telephone: site.phone,
      address: { '@type': 'PostalAddress', addressLocality: site.city, streetAddress: site.address, addressCountry: 'RU' },
      sameAs: [site.telegram, site.vk],
      employee: { '@type': 'Person', name: site.coach, jobTitle: 'Тренер по боксу' },
    }),
  }],
})
useReveal()

const nav = [
  { href: '#coach', label: 'Тренер' },
  { href: '#training', label: 'Тренировки' },
  { href: '#schedule', label: 'Расписание' },
  { href: '#faq', label: 'Вопросы' },
  { href: '#contacts', label: 'Контакты' },
]
const scrolled = ref(false)
const menu = ref(false)
const pastHero = ref(false)
onMounted(() => {
  const on = () => { scrolled.value = window.scrollY > 40; pastHero.value = window.scrollY > window.innerHeight * 0.8 }
  on(); window.addEventListener('scroll', on, { passive: true })
})
const mapUrl = `https://yandex.ru/maps/?text=${encodeURIComponent(`Липецк, ${site.address}`)}`
</script>

<template>
  <div class="bg-night text-bone font-body antialiased selection:bg-blood selection:text-white">
    <!-- шапка -->
    <header
      class="fixed inset-x-0 top-0 z-40 transition-colors duration-300"
      :class="scrolled || menu ? 'bg-night/95 border-b border-white/10' : 'bg-transparent border-b border-transparent'"
    >
      <div class="mx-auto max-w-[1320px] h-16 md:h-20 px-5 md:px-10 flex items-center justify-between gap-6">
        <a href="#top" class="leading-tight">
          <span class="block font-display font-semibold text-[15px] md:text-base tracking-tight">Игорь Плаксин</span>
          <span class="block text-[12px] text-mute">тренер по боксу</span>
        </a>
        <nav class="hidden lg:flex items-center gap-9 text-[15px] text-bone/80">
          <a v-for="n in nav" :key="n.href" :href="n.href" class="hover:text-bone transition-colors">{{ n.label }}</a>
        </nav>
        <div class="flex items-center gap-2">
          <a :href="site.telegram" class="hidden sm:inline-flex items-center gap-2 bg-blood hover:bg-[#ee3229] transition-colors px-5 h-11 rounded-full text-[15px] font-semibold">Записаться</a>
          <button class="lg:hidden size-11 grid place-items-center rounded-full border border-white/20" :aria-expanded="menu" aria-label="Меню" @click="menu = !menu">
            <X v-if="menu" :size="20" /><Menu v-else :size="20" />
          </button>
        </div>
      </div>
      <nav v-if="menu" class="lg:hidden px-5 pb-6 flex flex-col text-lg">
        <a v-for="n in nav" :key="n.href" :href="n.href" class="py-3 border-b border-white/10" @click="menu = false">{{ n.label }}</a>
        <a :href="site.telegram" class="mt-5 inline-flex justify-center items-center bg-blood px-5 h-12 rounded-full font-semibold">Записаться на пробную</a>
      </nav>
    </header>

    <a href="#coach" class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-bone focus:text-night focus:px-4 focus:py-2 focus:rounded-full">К содержимому</a>
    <main id="top">
      <!-- первый экран -->
      <section class="relative h-[100svh] min-h-[640px] overflow-hidden">
        <Photo src="/img/hero-bg.jpg" alt="Игорь Плаксин на тренировке у груши" eager class="hero-zoom bw-hero absolute inset-0 h-full w-full object-cover object-[32%_30%]" />
        <div class="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-night/0" />
        <div class="absolute inset-0 bg-gradient-to-r from-night/80 via-night/20 to-transparent" />

        <div class="relative h-full mx-auto max-w-[1320px] px-5 md:px-10 flex flex-col justify-end pb-10 md:pb-14">
          <h1 data-reveal class="font-display font-bold uppercase leading-[.95] tracking-[-.03em] text-[clamp(44px,7.4vw,112px)] max-w-[11ch]">
            Бокс<br>в Липецке
          </h1>
          <p data-reveal style="--d:120ms" class="mt-6 max-w-[46ch] text-lg md:text-xl text-bone/85 leading-relaxed">
            Тренер Игорь Плаксин. Персональные тренировки, группы для взрослых и детей — от первой стойки до выхода на ринг.
          </p>
          <div data-reveal style="--d:220ms" class="mt-8 flex flex-wrap gap-3">
            <a :href="site.telegram" class="group inline-flex items-center gap-3 bg-blood hover:bg-[#ee3229] transition-colors pl-7 pr-5 h-14 rounded-full text-[17px] font-semibold">
              Записаться на пробную
              <span class="size-8 rounded-full bg-white/15 grid place-items-center transition-transform group-hover:translate-x-0.5"><ArrowRight :size="18" /></span>
            </a>
            <a href="#training" class="inline-flex items-center px-7 h-14 rounded-full border border-white/30 hover:border-white/70 hover:bg-white/5 transition-colors text-[17px] font-semibold">Форматы тренировок</a>
          </div>
          <div class="mt-12 md:mt-16 pt-5 border-t border-white/15 flex items-center justify-between text-sm text-bone/60">
            <span class="inline-flex items-center gap-2"><MapPin :size="16" /> {{ site.city }}, {{ site.address }}</span>
            <a href="#coach" class="hidden sm:inline-flex items-center gap-2 hover:text-bone transition-colors">Листайте <ArrowDown :size="16" /></a>
          </div>
        </div>
      </section>

      <!-- тренер -->
      <section id="coach" class="scroll-mt-20 py-24 md:py-36">
        <div class="mx-auto max-w-[1320px] px-5 md:px-10 grid lg:grid-cols-[5fr_6fr] gap-12 lg:gap-20 items-center">
          <figure data-reveal class="relative">
            <Photo src="/img/trainer.jpg" alt="Игорь Плаксин" sizes="(min-width:1024px) 45vw, 100vw" class="bw w-full aspect-[4/5] object-cover object-[50%_15%] rounded-[4px]" />
            <figcaption class="mt-4 text-sm text-mute">Игорь Плаксин, тренер по боксу</figcaption>
          </figure>
          <div>
            <h2 data-reveal class="font-display font-semibold leading-[1.05] tracking-[-.02em] text-[clamp(32px,4.2vw,60px)]">
              Классическая школа бокса и внимание к каждому
            </h2>
            <div data-reveal style="--d:100ms" class="mt-8 space-y-5 text-lg text-bone/80 leading-relaxed max-w-[58ch]">
              <p>Я тренирую больше пяти лет: взрослых, которые пришли с нуля, и ребят, которые выходят на ринг и привозят медали с турниров.</p>
              <p>Ставлю технику по классической школе: стойка, передвижение, удар — и только потом скорость и сила. Группы маленькие, поэтому я вижу каждого и поправляю на каждой тренировке.</p>
              <p>Бокс учит держать удар не только в ринге. Дисциплина, спокойствие и уверенность приходят вместе с техникой.</p>
            </div>
            <dl data-reveal style="--d:180ms" class="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
              <div v-for="f in site.facts" :key="f.label">
                <dt class="font-display font-semibold text-[clamp(30px,3.4vw,48px)] leading-none">{{ f.value }}</dt>
                <dd class="mt-3 text-sm text-mute leading-snug">{{ f.label }}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <!-- принцип тренера -->
      <section class="relative overflow-hidden border-y border-white/10">
        <div class="mx-auto max-w-[1320px] px-5 md:px-10 py-20 md:py-28">
          <p class="font-display font-bold uppercase leading-[1] tracking-[-.03em] text-[clamp(34px,6vw,92px)]">
            <span data-reveal class="block">Сначала техника.</span>
            <span data-reveal style="--d:140ms" class="block text-bone/45">Потом скорость.</span>
            <span data-reveal style="--d:280ms" class="block text-blood-text">Потом сила.</span>
          </p>
        </div>
      </section>

      <!-- форматы -->
      <section id="training" class="scroll-mt-20 py-24 md:py-32 bg-night-2">
        <div class="mx-auto max-w-[1320px] px-5 md:px-10">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 data-reveal class="font-display font-semibold leading-[1.05] tracking-[-.02em] text-[clamp(32px,4.2vw,60px)]">Тренировки</h2>
            <p data-reveal class="max-w-[42ch] text-bone/70 text-lg">Три формата — выберите свой или спросите тренера, с чего лучше начать.</p>
          </div>

          <div class="mt-14 md:mt-20 space-y-16 md:space-y-24">
            <article v-for="(f, i) in site.formats" :key="f.title" class="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
              <div data-reveal class="overflow-hidden rounded-[4px]" :class="i % 2 ? 'md:order-2' : ''">
                <Photo :src="f.img" :alt="f.title" sizes="(min-width:768px) 50vw, 100vw" class="bw w-full aspect-[4/3] object-cover hover:scale-[1.03] transition-transform duration-700" :style="{ objectPosition: f.pos }" />
              </div>
              <div data-reveal style="--d:100ms">
                <h3 class="font-display font-semibold text-[clamp(24px,2.6vw,38px)] leading-tight tracking-[-.01em]">{{ f.title }}</h3>
                <p class="mt-5 text-lg text-bone/75 leading-relaxed max-w-[52ch]">{{ f.text }}</p>
                <ul class="mt-6 space-y-2.5">
                  <li v-for="p in f.points" :key="p" class="flex items-center gap-3 text-bone/90"><span class="h-px w-5 bg-blood" />{{ p }}</li>
                </ul>
                <div class="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <span class="text-mute">{{ f.price }}</span>
                  <a :href="site.telegram" class="inline-flex items-center gap-2 font-semibold hover:text-blood-text transition-colors">Записаться <ArrowRight :size="18" /></a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- первая тренировка -->
      <section class="py-24 md:py-32">
        <div class="mx-auto max-w-[1320px] px-5 md:px-10">
          <h2 data-reveal class="font-display font-semibold leading-[1.05] tracking-[-.02em] text-[clamp(32px,4.2vw,60px)] max-w-[16ch]">Как проходит первая тренировка</h2>
          <ol class="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10 rounded-[4px] overflow-hidden">
            <li v-for="(s, i) in site.steps" :key="s.title" data-reveal :style="`--d:${i * 90}ms`" class="bg-night p-7 md:p-8 flex flex-col">
              <span class="font-display text-blood-text text-sm font-semibold">Шаг {{ i + 1 }}</span>
              <h3 class="mt-8 font-display font-semibold text-xl leading-snug">{{ s.title }}</h3>
              <p class="mt-3 text-bone/70 leading-relaxed">{{ s.text }}</p>
            </li>
          </ol>
        </div>
      </section>

      <!-- фото -->
      <section class="pb-24 md:pb-32">
        <div class="mx-auto max-w-[1320px] px-5 md:px-10">
          <div class="flex items-end justify-between gap-6">
            <h2 data-reveal class="font-display font-semibold leading-[1.05] tracking-[-.02em] text-[clamp(32px,4.2vw,60px)]">Зал и ученики</h2>
            <a :href="site.vk" class="hidden sm:inline-flex items-center gap-2 text-bone/70 hover:text-bone transition-colors">Больше во ВКонтакте <ArrowRight :size="18" /></a>
          </div>
          <div class="mt-12 columns-2 lg:columns-4 gap-3 md:gap-4 [&>*]:mb-3 md:[&>*]:mb-4">
            <figure v-for="(g, i) in site.gallery" :key="g.src" data-reveal :style="`--d:${(i % 4) * 70}ms`" class="break-inside-avoid overflow-hidden rounded-[4px]">
              <Photo :src="g.src" :alt="g.alt" sizes="(min-width:1024px) 25vw, 50vw" class="bw w-full hover:[filter:none] transition-[filter] duration-500" />
            </figure>
          </div>
        </div>
      </section>

      <!-- расписание -->
      <section id="schedule" class="scroll-mt-20 py-24 md:py-32 bg-night-2">
        <div class="mx-auto max-w-[1320px] px-5 md:px-10 grid lg:grid-cols-[1fr_2fr] gap-12">
          <div>
            <h2 data-reveal class="font-display font-semibold leading-[1.05] tracking-[-.02em] text-[clamp(32px,4.2vw,60px)]">Расписание</h2>
            <p data-reveal class="mt-5 text-bone/70 text-lg max-w-[34ch]">Не подходит время? Персональные тренировки — в любой день по договорённости.</p>
            <p class="mt-4 inline-block text-xs uppercase tracking-wider text-blood-text border border-blood-text/50 rounded-full px-3 py-1">пример расписания</p>
          </div>
          <div data-reveal class="border-t border-white/15">
            <div v-for="r in site.schedule" :key="r.day + r.group" class="grid grid-cols-[1fr_auto] sm:grid-cols-[1.1fr_1fr_1fr] items-baseline gap-x-6 gap-y-1 py-6 border-b border-white/15">
              <span class="font-display font-semibold text-lg md:text-2xl">{{ r.day }}</span>
              <span class="text-bone/80 md:text-lg tabular-nums sm:order-none order-3 col-span-2 sm:col-span-1">{{ r.time }}</span>
              <span class="text-right text-mute md:text-lg">{{ r.group }}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- вопросы -->
      <section id="faq" class="scroll-mt-20 py-24 md:py-32">
        <div class="mx-auto max-w-[1000px] px-5 md:px-10">
          <h2 data-reveal class="font-display font-semibold leading-[1.05] tracking-[-.02em] text-[clamp(32px,4.2vw,60px)]">Вопросы</h2>
          <div class="mt-12 border-t border-white/15">
            <details v-for="f in site.faq" :key="f.q" class="group border-b border-white/15">
              <summary class="flex items-center justify-between gap-6 py-6 cursor-pointer list-none text-lg md:text-xl font-semibold [&::-webkit-details-marker]:hidden">
                {{ f.q }}
                <Plus :size="22" class="shrink-0 text-bone/60 transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <p class="pb-7 -mt-1 max-w-[62ch] text-bone/75 text-lg leading-relaxed">{{ f.a }}</p>
            </details>
          </div>
        </div>
      </section>

      <!-- запись и контакты -->
      <section id="contacts" class="scroll-mt-20 relative overflow-hidden">
        <Photo src="/img/competition3.jpg" alt="" class="bw absolute inset-0 h-full w-full object-cover object-[50%_40%] opacity-35" />
        <div class="absolute inset-0 bg-gradient-to-b from-night via-night/80 to-night" />
        <div class="relative mx-auto max-w-[1320px] px-5 md:px-10 py-28 md:py-40">
          <h2 data-reveal class="font-display font-bold uppercase leading-[.95] tracking-[-.03em] text-[clamp(40px,6.4vw,96px)] max-w-[14ch]">Приходите на первую тренировку</h2>
          <p data-reveal style="--d:100ms" class="mt-6 max-w-[48ch] text-lg md:text-xl text-bone/80">Напишите в Telegram или позвоните — подберём группу и время. Отвечаю сам.</p>
          <div data-reveal style="--d:180ms" class="mt-10 flex flex-wrap gap-3">
            <a :href="site.telegram" class="inline-flex items-center gap-3 bg-blood hover:bg-[#ee3229] transition-colors px-7 h-14 rounded-full text-[17px] font-semibold"><Send :size="19" /> Написать в Telegram</a>
            <a :href="site.phoneHref" class="inline-flex items-center gap-3 px-7 h-14 rounded-full border border-white/30 hover:border-white/70 hover:bg-white/5 transition-colors text-[17px] font-semibold"><Phone :size="19" /> {{ site.phone }}</a>
          </div>
          <div class="mt-16 pt-8 border-t border-white/15 grid sm:grid-cols-3 gap-8 text-bone/80">
            <div><p class="text-sm text-mute">Адрес</p><p class="mt-2 text-lg">{{ site.city }}, {{ site.address }}</p><a :href="mapUrl" class="mt-2 inline-flex items-center gap-1.5 text-sm text-bone/70 hover:text-bone underline underline-offset-4 decoration-white/30">Открыть на карте</a></div>
            <div><p class="text-sm text-mute">Telegram</p><a :href="site.telegram" class="mt-2 block text-lg hover:text-bone">@igor_boxingcoach</a></div>
            <div><p class="text-sm text-mute">ВКонтакте</p><a :href="site.vk" class="mt-2 block text-lg hover:text-bone">vk.com/igor_plaxin</a></div>
          </div>
        </div>
      </section>
    </main>

    <!-- кнопка записи на телефоне после первого экрана -->
    <Transition enter-from-class="translate-y-full" leave-to-class="translate-y-full" enter-active-class="transition-transform duration-300" leave-active-class="transition-transform duration-300">
      <div v-if="pastHero" class="sm:hidden fixed inset-x-0 bottom-0 z-40 p-3 bg-night/95 border-t border-white/10">
        <a :href="site.telegram" class="flex justify-center items-center gap-2 bg-blood h-12 rounded-full font-semibold">Записаться на пробную</a>
      </div>
    </Transition>

    <footer class="border-t border-white/10 pb-20 sm:pb-0">
      <div class="mx-auto max-w-[1320px] px-5 md:px-10 py-8 flex flex-col sm:flex-row justify-between gap-3 text-sm text-mute">
        <span>© 2026 Игорь Плаксин, тренер по боксу · Липецк</span>
        <a href="#top" class="hover:text-bone">Наверх</a>
      </div>
    </footer>
  </div>
</template>

<style scoped>
a:focus-visible, button:focus-visible, summary:focus-visible { outline: 2px solid var(--color-blood); outline-offset: 3px; border-radius: 6px; }
</style>
