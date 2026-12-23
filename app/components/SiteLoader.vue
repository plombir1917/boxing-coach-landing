<script setup lang="ts">
// Заставка: красная линия растёт от центра по настоящей загрузке первого экрана (два слоя фото
// и шрифты), потом экран расходится по ней вверх и вниз. Остальные фото не ждём: они догружаются при прокрутке.
const SPRING = 5 // упругость линии: меньше — мягче и дольше
const WAIT_MS = 8000 // предел ожидания на плохой связи
const SCRIPT_SHARE = 0.15 // эту долю линия проходит в CSS, пока грузится сам скрипт

useHead({
  // без JS заставку некому убрать
  noscript: [{ innerHTML: '<style>.site-loader{display:none!important}.hero-line>span,.hero-in,.hero-zoom{animation:none!important}</style>' }],
  script: [{
    tagPosition: 'bodyClose',
    // имя показываем сразу своим шрифтом, без подмены на глазах; второй таймер — если основной скрипт не загрузился
    innerHTML: `(function(){var c=document.documentElement.classList,f=document.fonts,on=function(){c.add('loader-text-on')};setTimeout(on,1500);if(f&&f.load)Promise.all([f.load('600 1em Unbounded','Игорь'),f.load('400 1em Manrope','Тренер')]).then(on,on);else on();setTimeout(function(){c.add('loader-done','loader-off')},14000)})()`,
  }],
})

const visible = ref(true)
const line = ref<HTMLElement | null>(null)
let frame = 0
const block = (e: Event) => e.preventDefault()
const unblock = () => { removeEventListener('wheel', block); removeEventListener('touchmove', block) }
const loaded = (img: HTMLImageElement) => img.complete
  ? Promise.resolve()
  : new Promise<void>((ok) => { img.addEventListener('load', () => ok(), { once: true }); img.addEventListener('error', () => ok(), { once: true }) })

onMounted(() => {
  const el = line.value
  if (!el) return
  // страница не должна уехать под заставкой; overflow: hidden дал бы рывок из-за полосы прокрутки
  addEventListener('wheel', block, { passive: false })
  addEventListener('touchmove', block, { passive: false })

  const jobs: Promise<unknown>[] = [...document.querySelectorAll<HTMLImageElement>('.layer')].map(i => loaded(i).then(() => i.decode()))
  if (document.fonts) jobs.push(document.fonts.ready)
  let done = 0
  for (const j of jobs) j.catch(() => {}).then(() => done++)

  const css = () => Number(getComputedStyle(el).getPropertyValue('--progress')) || 0
  let shown = 0, speed = 0, last = 0, since = 0, seen = 0, taken = false
  const step = (now: number) => {
    if (!taken) {
      // подхватываем линию у CSS вместе со скоростью (по двум кадрам), чтобы на стыке не было рывка
      const p = css()
      if (last && now > last) {
        speed = Math.min(0.3, Math.max(0, (p - shown) / (now - last) * 1000))
        taken = true
        el.style.animation = 'none'
        el.style.setProperty('--progress', String(p))
      }
      shown = p
      last = since = now
      frame = requestAnimationFrame(step)
      return
    }
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now
    if (done !== seen) { seen = done; since = now }
    const ready = done >= jobs.length || now > WAIT_MS
    // пока файл качается, линия медленно идёт внутри его доли и не замирает
    const part = done + 0.6 * (1 - Math.exp((since - now) / 2500))
    // цель чуть дальше конца: линия доходит на ходу, а не ползёт последние проценты
    const goal = ready ? 1.08 : SCRIPT_SHARE + (0.95 - SCRIPT_SHARE) * part / jobs.length
    speed += (SPRING * SPRING * (goal - shown) - 2 * SPRING * speed) * dt
    shown = Math.min(1, shown + Math.max(speed, 0) * dt)
    el.style.setProperty('--progress', String(shown))
    if (shown < 1) { frame = requestAnimationFrame(step); return }
    document.documentElement.classList.add('loader-done') // первый экран начинает движение
    visible.value = false
    unblock()
  }
  frame = requestAnimationFrame(step)
})
onBeforeUnmount(() => { cancelAnimationFrame(frame); unblock() })
</script>

<template>
  <Transition name="part" :duration="1200">
    <div v-if="visible" ref="line" class="site-loader fixed inset-0 z-[100] overflow-hidden text-center" role="status">
      <span class="sr-only">Загружаем сайт</span>
      <div class="half half-t" aria-hidden="true">
        <span class="loader-text absolute inset-x-0 bottom-0 pb-6 md:pb-9 font-display font-semibold leading-none tracking-[-.035em] text-[clamp(30px,8.6vw,76px)]">Игорь Плаксин</span>
      </div>
      <div class="half half-b" aria-hidden="true">
        <span class="loader-text absolute inset-x-0 top-0 pt-5 md:pt-8 text-[15px] md:text-xl text-mute">Тренер по боксу</span>
      </div>
      <span class="loader-line" aria-hidden="true" />
    </div>
  </Transition>
</template>
