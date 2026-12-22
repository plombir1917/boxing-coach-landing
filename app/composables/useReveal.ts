// Плавное появление блоков при прокрутке. Контент видим по умолчанию: класс .reveal-ready
// ставится только когда JS работает, так что без JS ничего не прячется.
export function useReveal() {
  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const els = document.querySelectorAll<HTMLElement>('[data-reveal], [data-photo]')
    document.documentElement.classList.add('reveal-ready')
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) }
      }
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 })
    els.forEach((el) => io.observe(el))
    const lit = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) { e.target.classList.add('on'); lit.unobserve(e.target) }
    }, { rootMargin: '0px 0px -32% 0px' })
    document.querySelectorAll('.lit').forEach((el) => lit.observe(el))
  })
}
