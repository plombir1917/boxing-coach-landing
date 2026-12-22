<script setup lang="ts">
import { ArrowRight, ArrowDown, Phone, Send, MapPin, Plus, Menu, X } from 'lucide-vue-next'
import { site } from '~/data/site'

const mapUrl = `https://yandex.ru/maps/?text=${encodeURIComponent(`Липецк, ${site.address}`)}`
const siteUrl = useRuntimeConfig().public.siteUrl as string
const title = 'Игорь Плаксин — тренер по боксу в Липецке'
const description = 'Бокс в Липецке: персональные тренировки, группы для взрослых и детей. Тренер Игорь Плаксин. Запишитесь на пробную тренировку.'
useSeoMeta({
  title,
  description,
  themeColor: '#0d0c0b',
  ogType: 'website',
  ogLocale: 'ru_RU',
  ogSiteName: 'Игорь Плаксин — тренер по боксу',
  ogTitle: title,
  ogDescription: description,
  ogUrl: siteUrl + '/',
  ogImageAlt: 'Бокс в Липецке — тренер Игорь Плаксин',
  ogImage: `${siteUrl}/og.jpg`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  twitterCard: 'summary_large_image',
})
useHead({
  link: [
    { rel: 'canonical', href: siteUrl + '/' },
    { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
    { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96x96.png' },
    { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
    { rel: 'manifest', href: '/site.webmanifest' },
    ...['hero-back', 'hero-fg'].map(n => ({ rel: 'preload', as: 'image', type: 'image/webp', imagesrcset: `/img/w/${n}-800.webp 800w, /img/w/${n}-1200.webp 1200w, /img/w/${n}-1600.webp 1428w`, imagesizes: '(min-width:1024px) max(58vw, 130vh), max(100vw, 86vh)', fetchpriority: 'high' })),
  ],
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'SportsActivityLocation',
      name: 'Бокс с Игорем Плаксиным',
      description,
      url: siteUrl + '/',
      hasMap: mapUrl,
      areaServed: site.city,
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
  { href: '#faq', label: 'Вопросы' },
  { href: '#contacts', label: 'Контакты' },
]
const scrolled = ref(false)
const menu = ref(false)
const pastHero = ref(false)
const atContacts = ref(false)
const active = ref('')
const root = ref<HTMLElement | null>(null)
const heroSizes = '(min-width:1024px) max(58vw, 130vh), max(100vw, 86vh)'
const lw = (n: string) => `/img/w/${n}-800.webp 800w, /img/w/${n}-1200.webp 1200w, /img/w/${n}-1600.webp 1428w`
const layers = ref<HTMLElement | null>(null)
// первый экран: слои плавно следуют за курсором, на телефоне — за прокруткой; в покое медленно плывут сами
function pointerParallax() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  let tx = 0, ty = 0, x = 0, y = 0, t0 = performance.now(), raf = 0
  // без мыши (телефон) курсора нет — слои заметнее плывут сами
  const touch = matchMedia('(hover: none)').matches
  const amp = touch ? 1.7 : .6, sp = touch ? 1.5 : 1
  const onMove = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1 }
  addEventListener('pointermove', onMove, { passive: true })
  const tick = (now: number) => {
    raf = requestAnimationFrame(tick)
    const el = layers.value; if (!el) return
    const idle = (now - t0) / 1000
    const sy = Math.min(1, (scroller ? scroller.scrollTop : scrollY) / innerHeight)
    const gx = tx + Math.sin(idle * .35 * sp) * amp, gy = ty + Math.cos(idle * .27 * sp) * amp * .8 + sy * 1.6
    x += (gx - x) * .045; y += (gy - y) * .045
    el.style.setProperty('--px', x.toFixed(4)); el.style.setProperty('--py', y.toFixed(4))
  }
  raf = requestAnimationFrame(tick)
  onBeforeUnmount(() => { cancelAnimationFrame(raf); removeEventListener('pointermove', onMove) })
}
let scroller: HTMLElement | null = null
onMounted(() => {
  pointerParallax()
  // Встроенный браузер Telegram рисует свою полупрозрачную панель над страницей, и прокрученный
  // контент виден над шапкой. Там прокручиваем не окно, а корневой блок — под панелью остаётся фон.
  const w = window as unknown as { TelegramWebviewProxy?: unknown, TelegramWebview?: unknown }
  if (w.TelegramWebviewProxy || w.TelegramWebview || /Telegram/i.test(navigator.userAgent)) {
    document.documentElement.classList.add('tg')
    scroller = root.value ?? null
  }
  const y = () => scroller ? scroller.scrollTop : window.scrollY
  const on = () => { scrolled.value = y() > 40; pastHero.value = y() > window.innerHeight * 0.8 }
  on(); (scroller ?? window).addEventListener('scroll', on, { passive: true })
  // липкая кнопка прячется у контактов, где свои кнопки
  const contacts = document.getElementById('contacts')
  if (contacts) new IntersectionObserver(([e]) => { atContacts.value = !!e?.isIntersecting }, { rootMargin: '0px 0px -20% 0px' }).observe(contacts)
  // подсветка текущего раздела в меню
  // секции без пункта меню (data-nav="") сбрасывают подсветку
  const io = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) active.value = (e.target as HTMLElement).dataset.nav ?? '' }, { rootMargin: '-45% 0px -50% 0px' })
  document.querySelectorAll<HTMLElement>('[data-nav]').forEach(el => io.observe(el))
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') menu.value = false })
})
watch(menu, async (v) => {
  ;(scroller ?? document.documentElement).style.overflow = v ? 'hidden' : ''
  for (const el of document.querySelectorAll('main, footer')) (el as HTMLElement).inert = v
  if (v) { await nextTick(); document.querySelector<HTMLElement>('#mnav a')?.focus() }
})
</script>

<template>
  <div ref="root" class="page bg-night text-bone font-body antialiased selection:bg-blood selection:text-white">
    <a href="#coach" class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-bone focus:text-night focus:px-4 focus:py-2 focus:rounded-full">К содержимому</a>
    <!-- шапка -->
    <header
      class="fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top)] transition-colors duration-300 before:absolute before:inset-x-0 before:bottom-full before:h-[200px] before:transition-colors before:duration-300"
      :class="menu || scrolled ? 'bg-night border-b border-white/10 before:bg-night' : 'bg-transparent border-b border-transparent before:bg-transparent'"
    >
      <div class="mx-auto max-w-[1320px] 2xl:max-w-[1440px] h-16 md:h-20 px-5 md:px-10 flex lg:grid lg:grid-cols-[1fr_auto_1fr] items-center justify-between gap-6">
        <a href="#top" class="leading-tight py-1.5 justify-self-start" aria-label="Игорь Плаксин, тренер по боксу — наверх">
          <span class="block font-display font-semibold text-[15px] md:text-base tracking-tight">Игорь Плаксин</span>
          <span class="block text-[12px] text-mute">тренер по боксу</span>
        </a>
        <nav aria-label="Основное меню" class="hidden lg:flex items-center gap-9 text-[15px] text-bone/80">
          <a v-for="n in nav" :key="n.href" :href="n.href" class="relative py-3 hover:text-bone transition-colors after:absolute after:inset-x-0 after:bottom-1 after:h-px after:bg-blood after:origin-left after:transition-transform after:duration-300" :class="active === n.href ? 'text-bone after:scale-x-100' : 'after:scale-x-0'" :aria-current="active === n.href ? 'true' : undefined">{{ n.label }}</a>
        </nav>
        <div class="flex items-center gap-2 justify-self-end">
          <a :href="site.phoneHref" class="hidden xl:inline-flex items-center gap-2 px-3 h-11 text-[15px] text-bone/85 hover:text-bone transition-colors"><Phone :size="16" /> {{ site.phone }}</a>
          <a :href="site.telegram" class="btn btn-red max-sm:hidden px-5 h-11 text-[15px]">Записаться</a>
          <button class="lg:hidden size-11 grid place-items-center rounded-[4px] border border-white/20" :aria-expanded="menu" aria-controls="mnav" aria-label="Меню" @click="menu = !menu">
            <X v-if="menu" :size="20" /><Menu v-else :size="20" />
          </button>
        </div>
      </div>
      <Transition enter-from-class="opacity-0 -translate-y-2" leave-to-class="opacity-0 -translate-y-2" enter-active-class="transition duration-200" leave-active-class="transition duration-150">
      <nav v-if="menu" id="mnav" aria-label="Основное меню" class="lg:hidden px-5 pb-6 flex flex-col">
        <a v-for="n in nav" :key="n.href" :href="n.href" class="py-4 border-b border-white/10 font-display font-medium text-[22px] leading-tight tracking-[-.025em]" :class="active === n.href ? 'text-blood-text' : 'text-bone'" @click="menu = false">{{ n.label }}</a>
        <a :href="site.telegram" class="btn btn-red mt-5 px-5 h-12" @click="menu = false">Записаться на тренировку</a>
        <a :href="site.phoneHref" class="btn btn-line mt-3 px-5 h-12"><Phone :size="18" /> {{ site.phone }}</a>
      </nav>
      </Transition>
    </header>
    <div v-if="menu" class="lg:hidden fixed inset-0 z-30 bg-black/60" aria-hidden="true" @click="menu = false" />

    <main id="top">
      <!-- первый экран -->
      <section data-nav="" class="relative h-[100svh] min-h-[560px] [@media(max-height:500px)]:min-h-[460px] overflow-hidden">
        <div class="absolute top-0 right-0 w-full h-[66%] lg:h-full lg:w-[58%] [@media(max-height:500px)_and_(orientation:landscape)]:h-full [@media(max-height:500px)_and_(orientation:landscape)]:w-[55%] overflow-hidden">
          <!-- два слоя (scripts/layers.sh): зал и тренер с грушей; тренер смещается сильнее — объём -->
          <div ref="layers" class="hero-zoom absolute inset-0">
            <img :srcset="lw('hero-back')" :sizes="heroSizes" src="/img/hero-back.jpg" alt="" class="layer layer-back bw-hero" fetchpriority="high" decoding="async">
            <img :srcset="lw('hero-fg')" :sizes="heroSizes" src="/img/hero-fg.png" alt="Игорь Плаксин на тренировке у груши" class="layer layer-fg bw-hero" fetchpriority="high" decoding="async">
          </div>
          <div class="absolute inset-y-0 left-0 hidden lg:block [@media(max-height:500px)_and_(orientation:landscape)]:block w-1/2 bg-gradient-to-r from-night to-transparent" />
          <div class="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-night to-transparent lg:hidden" />
          <div class="grain absolute -inset-8 pointer-events-none [mask-image:linear-gradient(to_bottom,black_55%,transparent)] lg:[mask-image:linear-gradient(to_right,transparent,black_45%)]" aria-hidden="true" />
        </div>
        <div class="absolute inset-0 bg-gradient-to-t from-night via-night/55 via-35% to-night/0 lg:via-night/10" />
        <div class="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-night/70 to-transparent" />

        <div class="relative h-full mx-auto max-w-[1320px] 2xl:max-w-[1440px] px-5 md:px-10 flex flex-col justify-end pb-5 md:pb-14 [@media(max-height:500px)]:pt-20 [@media(max-height:500px)]:pb-4">
          <!-- на десктопе заголовок с кнопкой — по центру высоты (под шапкой), адрес — внизу -->
          <div class="lg:flex-1 lg:flex lg:flex-col lg:justify-center lg:pt-20">
            <h1 data-reveal class="font-display font-bold uppercase leading-[.95] tracking-[-.03em] text-[clamp(28px,9.8vw,64px)] lg:text-[clamp(48px,4.8vw,78px)] [@media(max-height:500px)]:text-[34px]">
              Тренировки<br>по&nbsp;боксу<br>в&nbsp;Липецке
            </h1>
            <p data-reveal style="--d:120ms" class="mt-4 md:mt-6 max-w-[40ch] text-lg md:text-[22px] text-bone/85 leading-snug">
              {{ nb('Групповые и персональные занятия.') }}
            </p>
            <div data-reveal style="--d:220ms" class="mt-8 flex flex-col sm:flex-row gap-3">
              <a :href="site.telegram" class="btn btn-red group px-8 h-[60px] text-[17px] max-[359px]:text-[16px]">
                Записаться на тренировку
                <ArrowRight :size="20" class="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
          <div class="mt-7 md:mt-16 lg:mt-0 pt-4 md:pt-5 border-t border-white/15 flex items-center justify-between text-sm text-bone/60">
            <span class="inline-flex items-center gap-2"><MapPin :size="16" /> {{ site.city }}, {{ site.address }}</span>
            <a href="#coach" class="hidden sm:inline-flex items-center gap-2 h-11 -my-3 hover:text-bone transition-colors">Листайте <ArrowDown :size="16" /></a>
          </div>
        </div>
      </section>

      <!-- тренер -->
      <section id="coach" data-nav="#coach" class="scroll-mt-20 py-20 md:py-40">
        <div class="mx-auto max-w-[1320px] 2xl:max-w-[1440px] px-5 md:px-10 grid md:grid-cols-2 gap-12 md:gap-10 lg:gap-24 items-center">
          <figure data-reveal class="relative">
            <!-- тренер без фона (scripts/trainer.sh) на тёмной плашке, голова выходит над её краем -->
            <div class="relative aspect-[4/5]">
              <div class="absolute inset-x-0 bottom-0 top-[24%] bg-gradient-to-b from-[#35302b] to-[#1b1715]" aria-hidden="true" />
              <img src="/img/trainer-cut.png" srcset="/img/w/trainer-cut-800.webp 800w, /img/w/trainer-cut-1200.webp 1024w" sizes="(min-width:1320px) 560px, (min-width:768px) 42vw, calc(100vw - 40px)" alt="Игорь Плаксин" loading="lazy" decoding="async"
                class="absolute bottom-0 left-1/2 -translate-x-1/2 h-full w-auto max-w-none">
            </div>
          </figure>
          <div>
            <h2 data-reveal class="h2">
              Классическая школа бокса и&nbsp;внимание к&nbsp;каждому
            </h2>
            <div data-reveal style="--d:100ms" class="mt-8 space-y-5 text-lg text-bone/80 leading-relaxed max-w-[58ch]">
              <p>{{ nb('Я тренирую больше пяти лет: взрослых, которые пришли с нуля, и ребят, которые выходят на ринг и привозят медали с турниров.') }}</p>
              <p>{{ nb('Ставлю технику по классической школе. На каждой тренировке смотрю за каждым и поправляю ошибки — так техника становится привычкой, а не набором движений.') }}</p>
            </div>
            <dl data-reveal style="--d:180ms" class="mt-12 md:mt-14 grid grid-cols-2 gap-6 border-t border-white/15 pt-8">
              <div v-for="f in site.facts" :key="f.label">
                <dt class="font-display font-medium tracking-[-.04em] text-[clamp(40px,5vw,76px)] leading-none">{{ f.value }}</dt>
                <dd class="mt-3 text-[15px] text-mute leading-snug">{{ f.label }}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <!-- принцип тренера -->
      <section data-nav="" class="relative overflow-hidden border-y border-white/10">
        <div class="mx-auto max-w-[1320px] 2xl:max-w-[1440px] px-5 md:px-10 py-20 md:py-40">
          <p class="font-display font-bold uppercase leading-[1.04] tracking-[-.035em] text-[6.7vw] md:text-[clamp(48px,6.6vw,96px)]">
            <span class="lit block">Сначала техника.</span>
            <span class="lit block">Потом скорость.</span>
            <span class="lit block text-[#d92a20]">Потом сила.</span>
          </p>
        </div>
      </section>

      <!-- форматы -->
      <section id="training" data-nav="#training" class="scroll-mt-20 py-20 md:py-40 bg-night-2">
        <div class="mx-auto max-w-[1320px] 2xl:max-w-[1440px] px-5 md:px-10">
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 data-reveal class="h2">Тренировки</h2>
            <p data-reveal class="max-w-[42ch] text-bone/70 text-lg">{{ nb('Три формата — выберите свой или спросите меня, с чего лучше начать.') }}</p>
          </div>

        </div>

        <!-- фото в край экрана, текст — по полю контейнера -->
        <div class="gut mt-14 md:mt-20 space-y-20 lg:space-y-28">
          <article v-for="(f, i) in site.formats" :key="f.title" class="grid items-center" :class="i % 2 ? 'lg:grid-cols-[43fr_57fr]' : 'lg:grid-cols-[57fr_43fr]'">
            <div data-photo class="overflow-hidden" :class="i % 2 ? 'lg:order-2' : ''">
              <Photo :src="f.img" :alt="f.title" sizes="(min-width:1024px) 57vw, 100vw" class="bw w-full aspect-[4/3] md:aspect-[16/10] lg:aspect-auto lg:h-[clamp(480px,42vw,760px)] object-cover" :style="{ objectPosition: f.pos }" />
            </div>
            <div data-reveal style="--d:120ms" class="pt-8 lg:py-0 px-[var(--gut)]" :class="i % 2 ? 'lg:pr-16 xl:pr-20' : 'lg:pl-16 xl:pl-20'">
              <h3 class="font-display font-medium text-[clamp(25px,2.7vw,42px)] leading-[1.12] tracking-[-.025em]">{{ nb(f.title) }}</h3>
              <p class="mt-5 text-lg text-bone/75 leading-relaxed max-w-[46ch]">{{ nb(f.text) }}</p>
              <ul class="mt-7 border-t border-white/12 max-w-[30rem]">
                <li v-for="p in f.points" :key="p" class="py-3 border-b border-white/12 text-bone/90">{{ nb(p) }}</li>
              </ul>
              <a :href="site.telegram" class="group mt-8 inline-flex items-center gap-3 min-h-11 font-semibold text-bone border-b border-white/25 hover:border-blood-text transition-colors">Узнать стоимость и записаться <ArrowRight :size="18" class="text-blood-text transition-transform group-hover:translate-x-1" /></a>
            </div>
          </article>
        </div>
      </section>

      <!-- первая тренировка -->
      <section data-nav="" class="py-20 md:py-40">
        <div class="mx-auto max-w-[1320px] 2xl:max-w-[1440px] px-5 md:px-10">
          <h2 data-reveal class="h2 max-w-[16ch]">Как проходит первая тренировка</h2>
          <ol class="mt-12 md:mt-20 border-b border-white/15">
            <li v-for="(s, i) in site.steps" :key="s.title" data-reveal class="border-t border-white/15 py-8 md:py-11 grid grid-cols-[2.25rem_1fr] md:grid-cols-[1fr_5fr_6fr] gap-x-3 md:gap-x-8 gap-y-3 items-baseline">
              <span class="font-display font-medium text-lg md:text-xl text-blood-text tabular-nums" aria-hidden="true">{{ i + 1 }}</span>
              <h3 class="font-display font-medium text-[clamp(21px,2.5vw,38px)] leading-[1.15] tracking-[-.025em]">{{ nb(s.title) }}</h3>
              <p class="max-md:col-start-2 text-bone/70 text-lg leading-relaxed max-w-[46ch]">{{ nb(s.text) }}</p>
            </li>
          </ol>
        </div>
      </section>

      <!-- фото -->
      <section data-nav="" class="pb-20 md:pb-40">
        <div class="mx-auto max-w-[1320px] 2xl:max-w-[1440px] px-5 md:px-10">
          <div class="flex items-end justify-between gap-6">
            <h2 data-reveal class="h2">Зал и ученики</h2>
            <a :href="site.vk" class="group hidden sm:inline-flex items-center gap-3 min-h-11 font-semibold border-b border-white/25 hover:border-blood-text transition-colors">Больше во ВКонтакте <ArrowRight :size="18" class="text-blood-text transition-transform group-hover:translate-x-1" /></a>
          </div>
          <div class="mt-12 md:mt-16 grid grid-cols-2 lg:grid-cols-12 gap-3 md:gap-4">
            <figure v-for="(g, i) in site.gallery" :key="g.src" data-photo :style="`--d:${(i % 3) * 90}ms`" class="overflow-hidden lg:aspect-auto lg:h-[clamp(420px,37vw,600px)]" :class="[g.span, g.m]">
              <Photo :src="g.src" :alt="g.alt" sizes="(min-width:1024px) 56vw, 100vw" class="bw h-full w-full object-cover" :style="{ objectPosition: g.pos }" />
            </figure>
          </div>
          <a :href="site.vk" class="sm:hidden mt-6 inline-flex items-center gap-3 min-h-11 font-semibold border-b border-white/25">Больше во ВКонтакте <ArrowRight :size="18" class="text-blood-text" /></a>
        </div>
      </section>


      <!-- вопросы -->
      <section id="faq" data-nav="#faq" class="scroll-mt-20 py-20 md:py-40 bg-night-2">
        <div class="mx-auto max-w-[1320px] 2xl:max-w-[1440px] px-5 md:px-10 grid lg:grid-cols-[5fr_7fr] gap-10 lg:gap-20">
          <div class="lg:sticky lg:top-28 self-start">
            <h2 data-reveal class="h2 lg:-mt-2">Вопросы</h2>
            <p data-reveal style="--d:100ms" class="mt-5 text-lg text-bone/70 max-w-[32ch]">{{ nb('Не нашли ответ? Напишите — отвечу сам.') }}</p>
            <a data-reveal style="--d:160ms" :href="site.telegram" class="group mt-4 inline-flex items-center gap-3 min-h-11 font-semibold border-b border-white/25 hover:border-blood-text transition-colors"><Send :size="17" class="text-blood-text" /> Написать в Telegram</a>
          </div>
          <div class="border-t border-white/15">
            <details v-for="f in site.faq" :key="f.q" class="group border-b border-white/15">
              <summary class="flex items-center justify-between gap-6 py-6 cursor-pointer list-none text-lg md:text-xl font-semibold [&::-webkit-details-marker]:hidden">
                {{ nb(f.q) }}
                <Plus :size="22" class="shrink-0 text-bone/60 transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <p class="pb-7 -mt-1 max-w-[62ch] text-bone/75 text-lg leading-relaxed">{{ nb(f.a) }}</p>
            </details>
          </div>
        </div>
      </section>

      <!-- запись и контакты -->
      <section id="contacts" data-nav="#contacts" class="scroll-mt-20 relative overflow-hidden">
        <!-- кадр из угла ринга: на десктопе справа, на телефоне сверху -->
        <div class="relative h-[92vw] max-h-[620px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:max-h-none lg:w-[56%]">
          <Photo src="/img/competition3.jpg" alt="Тренер с учеником в углу ринга между раундами" sizes="(min-width:1024px) 56vw, 100vw" class="bw h-full w-full object-cover object-[60%_30%]" />
          <!-- на пиксель шире фото: иначе Safari оставляет тонкую светлую линию по краю -->
          <div class="absolute -inset-px hidden lg:block bg-gradient-to-r from-night from-[1%] via-night/50 via-40% to-transparent" />
          <div class="absolute -inset-px bg-gradient-to-t from-night from-[1%] via-transparent via-45% to-transparent lg:via-night/60 lg:via-30% lg:to-60%" />
        </div>
        <div class="relative mx-auto max-w-[1320px] 2xl:max-w-[1440px] px-5 md:px-10 -mt-24 lg:mt-0 pb-16 lg:py-40">
          <h2 data-reveal class="font-display font-bold uppercase leading-[.95] tracking-[-.03em] text-[clamp(32px,9vw,64px)] lg:text-[clamp(48px,5vw,88px)] max-w-[14ch]">Приходите на&nbsp;первую тренировку</h2>
          <p data-reveal style="--d:100ms" class="mt-6 max-w-[48ch] text-lg md:text-xl text-bone/80">{{ nb('Напишите в Telegram или позвоните — подберу группу и время. Отвечаю сам.') }}</p>
          <div data-reveal style="--d:180ms" class="mt-10 flex flex-wrap gap-3">
            <a :href="site.telegram" class="btn btn-red px-8 h-[60px] text-[17px] max-sm:w-full"><Send :size="19" /> Написать в Telegram</a>
            <a :href="site.phoneHref" class="btn btn-line px-8 h-[60px] text-[17px] max-sm:w-full"><Phone :size="19" /> {{ site.phone }}</a>
          </div>
          <div class="mt-16 pt-8 border-t border-white/15 grid sm:grid-cols-3 gap-8 text-bone/80">
            <div><p class="text-sm text-mute">Адрес</p><p class="mt-1 min-h-11 flex items-center text-lg">{{ site.city }}, {{ site.address }}</p><a :href="mapUrl" class="inline-flex items-center gap-1.5 min-h-11 text-sm text-bone/70 hover:text-bone underline underline-offset-4 decoration-white/30">Открыть на карте</a></div>
            <div><p class="text-sm text-mute">Telegram</p><a :href="site.telegram" class="mt-1 inline-flex items-center min-h-11 text-lg hover:text-bone">@igor_boxingcoach</a></div>
            <div><p class="text-sm text-mute">ВКонтакте</p><a :href="site.vk" class="mt-1 inline-flex items-center min-h-11 text-lg hover:text-bone">vk.com/igor_plaxin</a></div>
          </div>
        </div>
      </section>
    </main>

    <!-- кнопка записи на телефоне после первого экрана -->
    <Transition enter-from-class="translate-y-full" leave-to-class="translate-y-full" enter-active-class="transition-transform duration-300" leave-active-class="transition-transform duration-300">
      <div v-if="pastHero && !atContacts && !menu" class="sm:hidden fixed inset-x-0 bottom-0 z-40 p-3 pb-[max(.75rem,env(safe-area-inset-bottom))] bg-night/95 border-t border-white/10 flex gap-2">
        <a :href="site.telegram" class="btn btn-red flex-1 h-12">Записаться на тренировку</a>
        <a :href="site.phoneHref" class="btn btn-line size-12 shrink-0" aria-label="Позвонить"><Phone :size="20" /></a>
      </div>
    </Transition>

    <footer class="border-t border-white/10">
      <div class="mx-auto max-w-[1320px] 2xl:max-w-[1440px] px-5 md:px-10 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm text-mute">
        <span>© 2026 Игорь Плаксин, тренер по боксу · Липецк</span>
        <a href="#top" class="inline-flex items-center min-h-11 hover:text-bone">Наверх</a>
      </div>
    </footer>
  </div>
</template>

<style scoped>
a:focus-visible, button:focus-visible, summary:focus-visible { outline: 2px solid var(--color-bone); outline-offset: 3px; border-radius: 4px; }
</style>
