<script setup lang="ts">
const { open, init, answer } = useMetrika()
onMounted(init)
</script>
<template>
  <Transition enter-from-class="translate-y-full" leave-to-class="translate-y-full" enter-active-class="transition-transform duration-300" leave-active-class="transition-transform duration-300">
    <section v-if="open" aria-label="Согласие на cookie" class="fixed inset-x-0 bottom-0 z-40 bg-night-3 text-bone font-body border-t border-white/15 pb-[env(safe-area-inset-bottom)]">
      <div class="mx-auto max-w-[1320px] 2xl:max-w-[1440px] px-5 md:px-10 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <p class="text-[15px] leading-snug text-bone/85 max-w-[68ch]">Можно включить Яндекс Метрику? Она использует cookie и показывает, как посетители находят сайт. <a href="/privacy" class="underline underline-offset-4 decoration-white/40 hover:text-bone">Подробнее</a></p>
        <div class="grid grid-cols-2 gap-2 shrink-0">
          <button type="button" class="btn btn-line px-6 h-11" @click="answer(false)">Нет</button>
          <button type="button" class="btn btn-line px-6 h-11" @click="answer(true)">Разрешить</button>
        </div>
      </div>
    </section>
  </Transition>
</template>
