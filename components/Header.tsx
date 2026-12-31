import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
import Link from './Link'
import MobileNav from './MobileNav'
import ThemeSwitch from './ThemeSwitch'
import SearchButton from './SearchButton'

const Header = () => {
  return (
    <header className="flex w-full items-center justify-between border-b border-[var(--border-hairline)] py-5">
      <Link
        href="/"
        aria-label={siteMetadata.headerTitle}
        className="inline-flex min-h-[44px] min-w-[44px] items-center gap-3 pr-2"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[rgb(38,51,68)] bg-[var(--bg-specimen)] font-mono text-xs font-semibold tracking-tight text-[var(--ink-on-specimen)]">
          IY<span className="text-[var(--specimen-amber)]">.</span>
        </span>
        <span className="flex flex-col">
          <span className="font-display text-base leading-tight font-bold tracking-tight text-[var(--ink-primary)]">
            {siteMetadata.headerTitle}
          </span>
          <span className="hidden font-mono text-xs text-[var(--ink-muted)] sm:inline">
            devbull.xyz
          </span>
        </span>
      </Link>

      <div className="flex items-center gap-1 sm:gap-2">
        <nav aria-label="Primary" className="hidden items-center gap-1 sm:flex">
          {headerNavLinks
            .filter((link) => link.href !== '/')
            .map((link) => (
              <Link
                key={link.title}
                href={link.href}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md px-3 text-sm font-medium text-[var(--ink-secondary)] transition-opacity hover:text-[var(--accent-primary)]"
              >
                {link.title}
              </Link>
            ))}
        </nav>
        <SearchButton />
        <ThemeSwitch />
        <MobileNav />
      </div>
    </header>
  )
}

export default Header
