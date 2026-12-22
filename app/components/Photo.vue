<script setup lang="ts">
// Фото с WebP 800/1200/1600 и jpg-запасом. src — путь к jpg в /img.
const props = withDefaults(defineProps<{ src: string; alt: string; sizes?: string; eager?: boolean }>(), { sizes: '100vw' })
// фото кешируются на 30 дней: после перекраски (scripts/grade.sh) увеличить v, иначе у посетителей останутся старые
const v = '?v=2'
const base = computed(() => props.src.replace(/^\/img\//, '/img/w/').replace(/\.jpg$/, ''))
</script>
<template>
  <img
    :src="src + v"
    :srcset="`${base}-800.webp${v} 800w, ${base}-1200.webp${v} 1200w, ${base}-1600.webp${v} 1600w`"
    :sizes="sizes"
    :alt="alt"
    :loading="eager ? 'eager' : 'lazy'"
    :fetchpriority="eager ? 'high' : undefined"
    :decoding="eager ? 'sync' : 'async'"
  >
</template>
