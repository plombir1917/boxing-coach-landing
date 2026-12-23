// Плавное появление блоков при прокрутке. Контент видим по умолчанию: класс .reveal-ready
// ставится только когда JS работает, так что без JS ничего не прячется.
export function useReveal() {
  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const els = document.querySelectorAll<HTMLElement>('[data-reveal], [data-photo], [data-rise]')
    document.documentElement.classList.add('reveal-ready')
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        const el = e.target
        io.unobserve(el)
        const show = () => el.classList.add('is-in')
        // шторка ждёт загрузки фото, иначе на медленной сети открывалась бы пустота
        const img = el.matches('[data-photo]') ? el.querySelector('img') : null
        if (!img || img.complete) show()
        else { img.loading = 'eager'; img.addEventListener('load', show, { once: true }); img.addEventListener('error', show, { once: true }) }
      }
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 })
    els.forEach((el) => io.observe(el))
    // закрытое шторкой фото браузер сам не грузит (loading=lazy считает его невидимым) — запускаем заранее
    const near = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) { const i = e.target.querySelector('img'); if (i) i.loading = 'eager'; near.unobserve(e.target) }
    }, { rootMargin: '900px 0px' })
    document.querySelectorAll('[data-photo]').forEach((el) => near.observe(el))
    // принцип тренера: каждая строка разгорается вслед за прокруткой и назад уже не гаснет
    const lines = [...document.querySelectorAll<HTMLElement>('.lit')].map(el => ({ el, goal: 0, now: 0 }))
    const block = lines[0]?.el.parentElement
    if (!block) return
    let raf = 0, last = 0, seen = false
    const tick = (t: number) => {
      const k = 1 - Math.exp(-Math.min(t - last, 50) / 220)
      last = t
      for (const l of lines) {
        const from = innerHeight * .82, way = innerHeight * .3
        l.goal = Math.max(l.goal, Math.min(1, (from - l.el.getBoundingClientRect().top) / way))
        l.now += (l.goal - l.now) * k
        l.el.style.setProperty('--lit', l.now.toFixed(3))
      }
      if (lines.every(l => l.now > .995)) { lit.disconnect(); lines.forEach(l => l.el.style.setProperty('--lit', '1')); return }
      // пролистали быстро — строки догорают и за экраном
      if (seen || lines.some(l => l.goal - l.now > .005)) raf = requestAnimationFrame(tick)
    }
    const lit = new IntersectionObserver(([e]) => { seen = !!e?.isIntersecting; cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(tick) })
    lit.observe(block)
  })
}
