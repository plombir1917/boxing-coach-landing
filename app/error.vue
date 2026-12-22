<script setup lang="ts">
const props = defineProps<{ error: { statusCode: number } }>()
useSeoMeta({ title: props.error.statusCode === 404 ? 'Страница не найдена' : 'Ошибка', robots: 'noindex' })
</script>
<template>
  <main class="min-h-dvh bg-night text-bone font-body grid place-items-center px-6">
    <div class="text-center">
      <p class="font-display font-bold text-[clamp(80px,16vw,200px)] leading-none tracking-[-.04em]">{{ error.statusCode }}</p>
      <p class="mt-4 text-lg text-bone/75">{{ error.statusCode === 404 ? 'Такой страницы нет. Зато есть тренировки.' : 'Что-то пошло не так.' }}</p>
      <a href="/" class="mt-8 btn btn-red px-8 h-[60px] text-[17px]">На главную</a>
    </div>
  </main>
</template>
