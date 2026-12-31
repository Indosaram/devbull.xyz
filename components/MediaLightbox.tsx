'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

interface MediaLightboxProps {
  open: boolean
  title: string
  caption?: string
  onClose: () => void
  children: ReactNode
}

export function MediaLightbox({ open, title, caption, onClose, children }: MediaLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!open) return

    previousFocusRef.current = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
      previousFocusRef.current?.focus()
    }
  }, [open, onClose])

  if (!open || typeof document === 'undefined') return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close expanded view"
        onClick={onClose}
        className="fixed inset-0 h-full w-full cursor-default border-0 bg-[rgba(11,15,20,0.84)] p-0"
      />

      <div className="relative z-10 flex max-h-[92dvh] w-[min(94vw,1400px)] flex-col overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] px-4 py-2.5 sm:px-6">
          <span className="truncate font-mono text-xs font-semibold text-[var(--ink-muted)]">
            {title}
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close expanded view"
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 font-mono text-xs font-semibold text-[var(--ink-primary)] transition-opacity hover:border-[var(--border-strong)] hover:text-[var(--accent-primary)]"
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
            >
              <path d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5" />
            </svg>
            <span>Close</span>
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-auto p-4 sm:p-8">{children}</div>

        {caption && (
          <div className="border-t border-[var(--border-hairline)] px-4 py-3 text-xs leading-relaxed text-[var(--ink-muted)] sm:px-6">
            {caption}
          </div>
        )}
      </div>
    </div>,
    document.body
  )
}

export function ChartLightboxListener() {
  const [active, setActive] = useState<{ title: string; svgHtml: string } | null>(null)

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      if (!target) return
      const trigger = target.closest('[data-chart-expand="true"], [data-chart-stage="true"]')
      if (!trigger) return
      const wrapper = trigger.closest('[data-chart-zoom="true"]') as HTMLElement | null
      if (!wrapper) return
      const svg = wrapper.querySelector('[data-chart-stage="true"] svg')
      if (!svg) return
      const title = wrapper.getAttribute('data-chart-title') || 'Expanded figure'
      setActive({ title, svgHtml: svg.outerHTML })
    }

    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])

  return (
    <MediaLightbox
      open={Boolean(active)}
      title={active?.title || 'Expanded figure'}
      onClose={() => setActive(null)}
    >
      {active && (
        <div
          className="mx-auto w-full min-w-[680px]"
          dangerouslySetInnerHTML={{ __html: active.svgHtml }}
        />
      )}
    </MediaLightbox>
  )
}
