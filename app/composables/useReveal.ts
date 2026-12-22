// Плавное появление блоков при прокрутке. Контент видим по умолчанию: класс .reveal-ready
// ставится только когда JS работает, так что без JS ничего не прячется.
export function useReveal() {
  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const els = document.querySelectorAll<HTMLElement>('[data-reveal], [data-photo]')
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
    const lit = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) { e.target.classList.add('on'); lit.unobserve(e.target) }
    }, { rootMargin: '0px 0px -32% 0px' })
    document.querySelectorAll('.lit').forEach((el) => lit.observe(el))
  })
}
