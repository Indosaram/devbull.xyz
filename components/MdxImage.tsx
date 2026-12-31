'use client'

import { useEffect, useRef, useState, type ImgHTMLAttributes } from 'react'
import NextImage, { type ImageProps } from 'next/image'
import { MediaLightbox } from './MediaLightbox'

const basePath = process.env.BASE_PATH || ''

function resolveSrc(src: ImageProps['src']): ImageProps['src'] {
  if (typeof src === 'string' && src.startsWith('/') && !src.startsWith('//')) {
    return `${basePath}${src}`
  }
  return src
}

export function MdxBlockImage({ src, alt = '', className, ...rest }: ImageProps) {
  const [open, setOpen] = useState(false)
  const resolved = resolveSrc(src)
  const modalSrc = typeof resolved === 'string' ? resolved : undefined

  return (
    <div className="my-6 flex flex-col items-center">
      <button
        type="button"
        onClick={() => modalSrc && setOpen(true)}
        aria-label={alt ? `Expand image: ${alt}` : 'Expand image'}
        className="group relative block max-w-full cursor-zoom-in overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5 transition-opacity hover:border-[var(--border-strong)]"
      >
        <NextImage
          src={resolved}
          alt={alt}
          className={`h-auto max-w-full rounded-lg ${className || ''}`.trim()}
          {...rest}
        />
      </button>

      {modalSrc && (
        <MediaLightbox open={open} title={alt || 'Expanded image'} onClose={() => setOpen(false)}>
          <div className="flex items-center justify-center">
            {/* Full-viewport lightbox renders native img to preserve intrinsic aspect ratio */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={modalSrc}
              alt={alt}
              className="h-auto max-h-[78dvh] w-auto max-w-full rounded-lg object-contain"
            />
          </div>
        </MediaLightbox>
      )}
    </div>
  )
}

export function MdxInlineImage({
  src,
  alt = '',
  className,
  width,
  height,
  ...rest
}: ImgHTMLAttributes<HTMLImageElement>) {
  const imgRef = useRef<HTMLImageElement>(null)
  const [zoomable, setZoomable] = useState(false)
  const [open, setOpen] = useState(false)
  const resolvedSrc =
    typeof src === 'string' && src.startsWith('/') && !src.startsWith('//')
      ? `${basePath}${src}`
      : src

  useEffect(() => {
    const el = imgRef.current
    if (!el || typeof resolvedSrc !== 'string' || !resolvedSrc) return
    if (el.closest('a')) return
    const checkSize = () => {
      if (el.naturalWidth === 0 || el.naturalWidth > 48) {
        setZoomable(true)
      }
    }
    if (el.complete) {
      checkSize()
    } else {
      el.addEventListener('load', checkSize, { once: true })
      return () => el.removeEventListener('load', checkSize)
    }
  }, [resolvedSrc])

  const imageEl = (
    /* Raw MDX img supports arbitrary external URLs without static dimensions */
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      ref={imgRef}
      src={resolvedSrc}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      className={`h-auto max-w-full rounded-lg ${zoomable ? 'cursor-zoom-in' : ''} ${className || ''}`.trim()}
      {...rest}
    />
  )

  if (!zoomable || typeof resolvedSrc !== 'string') {
    return imageEl
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={alt ? `Expand image: ${alt}` : 'Expand image'}
        className="inline-block max-w-full cursor-zoom-in border-0 bg-transparent p-0 align-middle"
      >
        {imageEl}
      </button>
      <MediaLightbox open={open} title={alt || 'Expanded image'} onClose={() => setOpen(false)}>
        <div className="flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={resolvedSrc}
            alt={alt}
            className="h-auto max-h-[78dvh] w-auto max-w-full rounded-lg object-contain"
          />
        </div>
      </MediaLightbox>
    </>
  )
}
