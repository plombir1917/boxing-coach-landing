// Яндекс Метрика: подключается только после согласия посетителя и только если задан номер счётчика.
// Цели (создать в Метрике как «JavaScript-событие»): telegram, phone, map, vk.
const KEY = 'cookie-consent'
type Ym = ((...a: unknown[]) => void) & { a?: unknown[][]; l?: number }
const read = () => { try { return localStorage.getItem(KEY) } catch { return null } }
const save = (v: string) => { try { localStorage.setItem(KEY, v) } catch { /* приватный режим: спросим снова */ } }

let started = false
function start(id: string) {
  if (started) return
  started = true
  const w = window as unknown as { ym?: Ym }
  if (!w.ym) {
    const q: Ym = (...a) => { (q.a = q.a || []).push(a) }
    q.l = Date.now()
    w.ym = q
  }
  const s = document.createElement('script')
  s.async = true
  s.src = 'https://mc.yandex.ru/metrika/tag.js'
  document.head.append(s)
  // вебвизор выключен: записи действий посетителей для этого сайта не нужны
  w.ym(Number(id), 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: false })
  document.addEventListener('click', (e) => {
    const href = (e.target as Element | null)?.closest?.('a')?.getAttribute('href') ?? ''
    const goal = href.startsWith('tel:') ? 'phone' : href.includes('t.me/') ? 'telegram' : href.includes('yandex.ru/maps') ? 'map' : href.includes('vk.com/') ? 'vk' : ''
    if (goal) w.ym?.(Number(id), 'reachGoal', goal)
  }, { capture: true })
}

export function useMetrika() {
  const id = String(useRuntimeConfig().public.metrikaId || '')
  const open = useState('cookie-open', () => false)
  return {
    open,
    show: () => { open.value = true },
    init: () => {
      if (!id) return
      const v = read()
      if (v === 'yes') return start(id)
      if (v === 'no') return
      const cta = document.querySelector('#top .btn-red')
      if (!cta || matchMedia('(min-width: 1024px) and (min-height: 700px)').matches) { open.value = true; return }
      // на телефоне плашка закрыла бы кнопку записи — ждём, пока первый экран прокрутят
      const io = new IntersectionObserver(([e]) => { if (e && !e.isIntersecting) { io.disconnect(); open.value = true } })
      io.observe(cta)
    },
    answer: (yes: boolean) => {
      save(yes ? 'yes' : 'no')
      open.value = false
      if (yes) start(id)
      else if (started) location.reload() // отозвали согласие — страница без счётчика
    },
  }
}
