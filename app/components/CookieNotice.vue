<script setup lang="ts">
// Вопрос про cookie. Сам показывается только между первым экраном и контактами, чтобы не закрывать
// ни заголовок с кнопкой, ни телефон, ни подвал. На телефоне стоит над липкой кнопкой записи.
const { open, restore, answer } = useMetrika()
const ask = ref(false)
const free = ref(false)
const visible = computed(() => open.value || (ask.value && free.value))

function place() {
  const first = document.querySelector('#top > section')
  const end = document.querySelector('#contacts') ?? document.querySelector('footer')
  const passed = !first || first.getBoundingClientRect().bottom < innerHeight * .2
  free.value = passed && (!end || end.getBoundingClientRect().top > innerHeight)
}
onMounted(() => {
  ask.value = restore()
  place()
  // capture: в браузере Telegram прокручивается не окно, а корневой блок
  document.addEventListener('scroll', place, { passive: true, capture: true })
  addEventListener('resize', place, { passive: true })
})
function reply(yes: boolean) {
  ask.value = false
  answer(yes)
}
</script>
<template>
  <Transition enter-from-class="opacity-0 translate-y-4" leave-to-class="opacity-0 translate-y-4" enter-active-class="transition-[opacity,translate] duration-500 ease-soft" leave-active-class="transition-[opacity,translate] duration-200">
    <section v-if="visible" aria-label="Согласие на cookie" class="fixed inset-x-3 bottom-[calc(4.5rem+max(.75rem,env(safe-area-inset-bottom)))] sm:left-auto sm:right-6 sm:bottom-6 sm:w-[304px] z-20 rounded-[4px] border border-white/15 bg-night-3 p-4 text-bone font-body shadow-[0_16px_48px_rgb(0_0_0/.5)]">
      <p class="text-[15px] leading-snug text-bone/85">Мы используем cookie. <a href="/privacy" class="underline underline-offset-4 decoration-white/40 hover:text-bone">Подробнее</a></p>
      <div class="mt-3 grid grid-cols-2 gap-2">
        <button type="button" class="btn btn-line h-11 text-[15px]" @click="reply(false)">Отклонить</button>
        <button type="button" class="btn btn-line h-11 text-[15px]" @click="reply(true)">Принять</button>
      </div>
    </section>
  </Transition>
</template>
