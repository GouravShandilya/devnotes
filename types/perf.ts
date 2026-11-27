export interface PerfSample {
  name: string
  performance: number
  accessibility: number
  bestPractices: number
  seo: number
  fcp: number
  lcp: number
  cls: number
  tbt: number
  speedIndex: number
  totalBytes: number
  scriptBytes: number
  imageBytes: number
  fontBytes: number
  requests: number
}

export interface PerfResults {
  measuredAt?: string
  environment?: {
    lighthouse: string
    chrome: string
    runs: number
    aggregation: string
    profile: string
    serving: string
  }
  baseline?: Record<string, PerfSample>
  optimised?: Record<string, PerfSample>
}
