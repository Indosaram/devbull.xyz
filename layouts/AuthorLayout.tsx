import { ReactNode } from 'react'
import type { Authors } from 'contentlayer/generated'
import Link from '@/components/Link'
import Image from '@/components/Image'

interface Props {
  children: ReactNode
  content: Omit<Authors, '_id' | '_raw' | 'body'>
}

export default function AuthorLayout({ children, content }: Props) {
  const { name, avatar, occupation, email, linkedin, github } = content

  return (
    <div className="space-y-10 pt-8 pb-8 sm:pt-12">
      <header className="space-y-2 border-b border-[var(--border-hairline)] pb-6">
        <div className="font-mono text-xs font-semibold text-[var(--accent-primary)]">Profile</div>
        <h1 className="font-display text-4xl leading-tight font-bold tracking-tight text-[var(--ink-primary)] sm:text-5xl">
          About {name}
        </h1>
      </header>

      <div className="grid items-start gap-10 lg:grid-cols-12">
        <aside className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 lg:col-span-4">
          <div className="flex flex-col items-start space-y-4">
            {avatar && (
              <Image
                src={avatar}
                alt={name}
                width={128}
                height={128}
                className="h-28 w-28 rounded-full border border-[var(--border-hairline)] object-cover"
              />
            )}
            <div>
              <h2 className="font-display text-xl font-bold text-[var(--ink-primary)]">{name}</h2>
              <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                {occupation || 'Systems, Rust & AI Infrastructure Engineer'}
              </p>
            </div>

            <div className="flex w-full flex-col gap-1 border-t border-[var(--border-hairline)] pt-4">
              {github && (
                <Link
                  href={github}
                  className="inline-flex min-h-[44px] items-center font-mono text-xs font-semibold text-[var(--accent-primary)] underline underline-offset-4"
                >
                  github.com/Indosaram
                </Link>
              )}
              {linkedin && (
                <Link
                  href={linkedin}
                  className="inline-flex min-h-[44px] items-center font-mono text-xs font-semibold text-[var(--ink-secondary)] underline underline-offset-4 hover:text-[var(--accent-primary)]"
                >
                  LinkedIn Profile
                </Link>
              )}
              {email && (
                <Link
                  href={`mailto:${email}`}
                  className="inline-flex min-h-[44px] items-center font-mono text-xs font-semibold text-[var(--ink-secondary)] underline underline-offset-4 hover:text-[var(--accent-primary)]"
                >
                  {email}
                </Link>
              )}
            </div>
          </div>
        </aside>

        <div className="prose dark:prose-invert lg:col-span-8">{children}</div>
      </div>
    </div>
  )
}
