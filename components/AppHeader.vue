<script setup lang="ts">
const links = [
  { to: '/blog', label: 'Blog' },
  { to: '/tools', label: 'Tools' },
  { to: '/perf', label: 'Performance' },
  { to: '/about', label: 'About' },
]
</script>

<template>
  <header class="border-b border-slate-200">
    <div
      class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-4 sm:px-6"
    >
      <NuxtLink to="/" class="text-xl font-extrabold tracking-tight text-ink">
        Dev<span class="text-brand">Notes</span>
      </NuxtLink>
      <nav aria-label="Primary">
        <ul class="flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium">
          <li v-for="link in links" :key="link.to">
            <NuxtLink
              :to="link.to"
              class="rounded py-2 text-slate-700 hover:text-brand"
              active-class="font-semibold text-brand underline underline-offset-4"
            >
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
