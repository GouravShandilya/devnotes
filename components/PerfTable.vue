<script setup lang="ts">
import type { PerfSample } from '~/types/perf'
import { formatBytes, formatChange, formatCls, formatMs } from '~/utils/format-metrics'

const props = defineProps<{
  title: string
  path: string
  baseline: PerfSample
  optimised: PerfSample
}>()

type Key = Exclude<keyof PerfSample, 'name'>
const rows: { label: string; key: Key; format: (n: number) => string; lowerIsBetter: boolean }[] = [
  { label: 'Performance score', key: 'performance', format: String, lowerIsBetter: false },
  { label: 'Accessibility score', key: 'accessibility', format: String, lowerIsBetter: false },
  { label: 'Best Practices score', key: 'bestPractices', format: String, lowerIsBetter: false },
  { label: 'SEO score', key: 'seo', format: String, lowerIsBetter: false },
  { label: 'Largest Contentful Paint', key: 'lcp', format: formatMs, lowerIsBetter: true },
  { label: 'Cumulative Layout Shift', key: 'cls', format: formatCls, lowerIsBetter: true },
  { label: 'Total Blocking Time', key: 'tbt', format: formatMs, lowerIsBetter: true },
  { label: 'First Contentful Paint', key: 'fcp', format: formatMs, lowerIsBetter: true },
  { label: 'Speed Index', key: 'speedIndex', format: formatMs, lowerIsBetter: true },
  { label: 'Total transferred', key: 'totalBytes', format: formatBytes, lowerIsBetter: true },
  { label: 'JavaScript transferred', key: 'scriptBytes', format: formatBytes, lowerIsBetter: true },
  { label: 'Images transferred', key: 'imageBytes', format: formatBytes, lowerIsBetter: true },
  { label: 'Fonts transferred', key: 'fontBytes', format: formatBytes, lowerIsBetter: true },
  { label: 'Requests', key: 'requests', format: String, lowerIsBetter: true },
]
const headingId = computed(() => `perf-${props.path.replace(/\W+/g, '-')}`)
</script>

<template>
  <section :aria-labelledby="headingId" class="mt-10">
    <h2 :id="headingId" class="text-xl font-bold">
      {{ title }} <span class="font-mono text-sm font-normal text-muted">{{ path }}</span>
    </h2>
    <div class="mt-4 overflow-x-auto">
      <table class="w-full min-w-[32rem] border-collapse text-left text-sm">
        <caption class="sr-only">
          Lighthouse results for
          {{
            title
          }}: unoptimised baseline compared with the optimised build
        </caption>
        <thead>
          <tr class="border-b-2 border-slate-300">
            <th scope="col" class="py-2 pr-4">Metric</th>
            <th scope="col" class="py-2 pr-4">Baseline</th>
            <th scope="col" class="py-2 pr-4">Optimised</th>
            <th scope="col" class="py-2">Change</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row.key" class="border-b border-slate-200">
            <th scope="row" class="py-2 pr-4 font-medium">{{ row.label }}</th>
            <td class="py-2 pr-4 tabular-nums">{{ row.format(baseline[row.key]) }}</td>
            <td class="py-2 pr-4 font-semibold tabular-nums">
              {{ row.format(optimised[row.key]) }}
            </td>
            <td class="py-2 tabular-nums text-muted">
              {{ formatChange(baseline[row.key], optimised[row.key]) }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
