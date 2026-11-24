<script setup lang="ts">
const baseline = useRuntimeConfig().public.baseline

useHead({
  link: baseline
    ? []
    : [
        {
          rel: 'preload',
          href: '/fonts/inter-latin-wght.woff2',
          as: 'font',
          type: 'font/woff2',
          crossorigin: 'anonymous',
        },
      ],
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
