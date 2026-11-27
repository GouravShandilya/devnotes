<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    src: string
    alt: string
    width: number
    height: number
    sizes?: string
    /** True for the LCP image: eager, high fetch priority and preloaded. */
    priority?: boolean
  }>(),
  { sizes: 'sm:100vw', priority: false },
)

// BASELINE=1 builds serve the raw originals with no dimensions, to measure what optimisation buys.
const baseline = useRuntimeConfig().public.baseline
const imgAttrs = computed(() => ({
  class: 'h-auto w-full',
  decoding: props.priority ? 'sync' : 'async',
}))
</script>

<template>
  <img v-if="baseline" :src="src" :alt="alt" class="w-full" />
  <NuxtPicture
    v-else
    :src="src"
    :alt="alt"
    :width="width"
    :height="height"
    :sizes="sizes"
    format="avif,webp"
    :loading="priority ? 'eager' : 'lazy'"
    :fetchpriority="priority ? 'high' : 'auto'"
    :preload="priority ? { fetchPriority: 'high' } : false"
    :img-attrs="imgAttrs"
  />
</template>
