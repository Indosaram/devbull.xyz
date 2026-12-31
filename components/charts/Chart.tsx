import svgData from './svg-data.json'

type ChartId = keyof typeof svgData

// MDX wraps bare text nodes in <p>, and <p> inside <text> makes the HTML parser
// close the <svg> early, so the figures are injected as a raw string instead.
//
// Keep Chart hook-free: legacy MDX posts import this file directly via mdx-bundler
// (esbuild), which strips 'use client' and evaluates it inside the RSC bundle.
// Click-to-zoom is handled by ChartLightboxListener via data-chart-* attributes.
export function Chart({ id, lang }: { id: ChartId; lang?: 'ko' | 'en' }) {
  const key = (lang === 'en' ? `${id}En` : id) as ChartId
  const svgHtml = svgData[key]
  const headingMatch = svgHtml.match(/<text[^>]*>([^<]+)<\/text>/)
  const labelMatch = svgHtml.match(/aria-label="([^"]+)"/)
  const title = (headingMatch?.[1] || labelMatch?.[1] || `Figure: ${id}`)
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')

  return (
    <div className="space-y-2" data-chart-zoom="true" data-chart-title={title}>
      <div className="flex items-center justify-end">
        <button
          type="button"
          data-chart-expand="true"
          aria-label={`Expand chart: ${title}`}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 font-mono text-xs font-medium text-[var(--ink-secondary)] transition-opacity hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
        >
          <svg
            aria-hidden="true"
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M10 2.5h3.5V6M6 13.5H2.5V10M13.5 2.5L9.5 6.5M2.5 13.5l4-4" />
          </svg>
          <span>Expand</span>
        </button>
      </div>

      <div
        data-chart-stage="true"
        className="cursor-zoom-in overflow-x-auto"
        title="Click to expand figure"
      >
        <div className="min-w-[640px] md:min-w-0" dangerouslySetInnerHTML={{ __html: svgHtml }} />
      </div>
    </div>
  )
}
