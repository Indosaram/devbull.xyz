'use client'

import { useState } from 'react'
import svgData from './svg-data.json'
import { MediaLightbox } from '../MediaLightbox'

type ChartId = keyof typeof svgData

// MDX wraps bare text nodes in <p>, and <p> inside <text> makes the HTML parser
// close the <svg> early, so the figures are injected as a raw string instead.
//
// Below `md` the column is narrower than the 720-unit viewBox, so hold 640px
// width and scroll horizontally; on tablet/desktop the wide breakout column lets
// the SVG expand cleanly up to ~1,048px, and clicking opens a full-viewport modal.
export function Chart({ id, lang }: { id: ChartId; lang?: 'ko' | 'en' }) {
  const [open, setOpen] = useState(false)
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
    <div className="space-y-2">
      <div className="flex items-center justify-end">
        <button
          type="button"
          onClick={() => setOpen(true)}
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
        role="presentation"
        onClick={() => setOpen(true)}
        className="cursor-zoom-in overflow-x-auto"
        title="Click to expand figure"
      >
        <div className="min-w-[640px] md:min-w-0" dangerouslySetInnerHTML={{ __html: svgHtml }} />
      </div>

      <MediaLightbox open={open} title={title} onClose={() => setOpen(false)}>
        <div
          className="mx-auto w-full min-w-[680px]"
          dangerouslySetInnerHTML={{ __html: svgHtml }}
        />
      </MediaLightbox>
    </div>
  )
}
