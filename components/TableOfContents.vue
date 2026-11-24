<script setup lang="ts">
export interface TocLink {
  id: string
  depth: number
  text: string
  children?: TocLink[]
}

const props = defineProps<{ links: TocLink[] }>()

const flat = computed(() => {
  const out: TocLink[] = []
  const walk = (items: TocLink[]) =>
    items.forEach((item) => {
      out.push(item)
      if (item.children) walk(item.children)
    })
  walk(props.links)
  return out
})
</script>

<template>
  <nav
    v-if="flat.length"
    aria-labelledby="toc-heading"
    class="rounded-xl border border-slate-200 bg-slate-50 p-5"
  >
    <h2 id="toc-heading" class="text-sm font-bold uppercase tracking-wide text-muted">
      On this page
    </h2>
    <ul class="mt-3 space-y-2 text-sm">
      <li v-for="item in flat" :key="item.id" :class="item.depth > 2 ? 'pl-4' : ''">
        <a
          :href="`#${item.id}`"
          class="text-slate-800 underline-offset-2 hover:text-brand hover:underline"
        >
          {{ item.text }}
        </a>
      </li>
    </ul>
  </nav>
</template>
