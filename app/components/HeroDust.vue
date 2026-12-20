<script setup lang="ts">
// Пылинки в тёплом свете зала: медленно поднимаются и покачиваются. Canvas, ~70 частиц,
// пауза, когда первый экран не виден или вкладка скрыта.
const el = ref<HTMLCanvasElement | null>(null)
onMounted(() => {
  const c = el.value; if (!c) return
  const ctx = c.getContext('2d'); if (!ctx) return
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  let w = 0, h = 0, raf = 0, visible = true
  const dpr = Math.min(devicePixelRatio || 1, 2)
  const resize = () => { w = c.clientWidth; h = c.clientHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0) }
  resize(); addEventListener('resize', resize)
  const rnd = (a: number, b: number) => a + Math.random() * (b - a)
  const N = Math.round(Math.min(90, Math.max(40, w * h / 14000)))
  const ps = Array.from({ length: N }, () => ({ x: rnd(0, w), y: rnd(0, h), r: rnd(.5, 2.1), a: rnd(.12, .55), vy: rnd(.06, .22), ph: rnd(0, 6.28), sw: rnd(.15, .5), blur: Math.random() < .15 }))
  let t = 0
  const frame = () => {
    raf = requestAnimationFrame(frame)
    if (!visible) return
    t += 1 / 60
    ctx.clearRect(0, 0, w, h)
    for (const p of ps) {
      p.y -= p.vy; p.x += Math.sin(t * .6 + p.ph) * p.sw * .3
      if (p.y < -10) { p.y = h + 10; p.x = rnd(0, w) }
      const tw = .65 + .35 * Math.sin(t * 1.3 + p.ph)
      const r = p.blur ? p.r * 3 : p.r
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 2)
      g.addColorStop(0, `rgba(255,214,160,${p.a * tw * (p.blur ? .35 : 1)})`)
      g.addColorStop(1, 'rgba(255,214,160,0)')
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r * 2, 0, 6.283); ctx.fill()
    }
  }
  const io = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting && !document.hidden })
  io.observe(c)
  document.addEventListener('visibilitychange', () => { visible = !document.hidden })
  frame()
  onBeforeUnmount(() => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', resize) })
})
</script>
<template>
  <canvas ref="el" class="absolute inset-0 h-full w-full pointer-events-none" aria-hidden="true" />
</template>
