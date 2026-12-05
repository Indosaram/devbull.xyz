import Link from 'next/link'
import { slug } from 'github-slugger'

interface Props {
  text: string
  interactive?: boolean
}

const Tag = ({ text, interactive = true }: Props) => {
  const label = text.trim()
  if (!interactive) {
    return (
      <span className="inline-flex items-center rounded border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-xs font-medium text-[var(--ink-muted)]">
        {label}
      </span>
    )
  }

  return (
    <Link
      href={`/tags/${slug(text)}`}
      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 font-mono text-xs font-medium text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--accent-primary)]"
    >
      {label}
    </Link>
  )
}

export default Tag
