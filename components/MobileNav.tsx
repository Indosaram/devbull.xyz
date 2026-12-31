'use client'

import { Dialog, DialogPanel, Transition, TransitionChild } from '@headlessui/react'
import { disableBodyScroll, enableBodyScroll, clearAllBodyScrollLocks } from 'body-scroll-lock'
import { Fragment, useState, useEffect, useRef } from 'react'
import Link from './Link'
import headerNavLinks from '@/data/headerNavLinks'
import siteMetadata from '@/data/siteMetadata'

const MobileNav = () => {
  const [navShow, setNavShow] = useState(false)
  const navRef = useRef(null)

  const onToggleNav = () => {
    setNavShow((status) => {
      if (navRef.current) {
        if (status) {
          enableBodyScroll(navRef.current)
        } else {
          disableBodyScroll(navRef.current)
        }
      }
      return !status
    })
  }

  useEffect(() => {
    return clearAllBodyScrollLocks
  }, [])

  return (
    <>
      <button
        type="button"
        aria-label="Open navigation menu"
        onClick={onToggleNav}
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)] sm:hidden"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          className="h-5 w-5"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>
      <Transition appear show={navShow} as={Fragment} unmount={false}>
        <Dialog as="div" onClose={onToggleNav} unmount={false}>
          <TransitionChild
            as={Fragment}
            enter="ease-out duration-200"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-150"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
            unmount={false}
          >
            <div className="fixed inset-0 z-60 bg-black/40" />
          </TransitionChild>

          <TransitionChild
            as={Fragment}
            enter="transition ease-out duration-200 transform"
            enterFrom="translate-x-full opacity-0"
            enterTo="translate-x-0 opacity-100"
            leave="transition ease-in duration-150 transform"
            leaveFrom="translate-x-0 opacity-100"
            leaveTo="translate-x-full opacity-0"
            unmount={false}
          >
            <DialogPanel className="fixed top-0 right-0 z-70 h-full w-full max-w-xs border-l border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6">
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
                <span className="font-display text-base font-bold text-[var(--ink-primary)]">
                  Navigation
                </span>
                <button
                  type="button"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
                  aria-label="Close navigation menu"
                  onClick={onToggleNav}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.75}
                    className="h-5 w-5"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>
              <nav ref={navRef} className="mt-6 flex flex-col gap-1">
                {headerNavLinks.map((link) => (
                  <Link
                    key={link.title}
                    href={link.href}
                    className="font-display inline-flex min-h-[48px] items-center rounded-md px-3 text-lg font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-primary)]"
                    onClick={onToggleNav}
                  >
                    {link.title}
                  </Link>
                ))}
                <div className="mt-4 flex flex-col gap-1 border-t border-[var(--border-hairline)] pt-4">
                  {siteMetadata.linkedin && (
                    <Link
                      href={siteMetadata.linkedin}
                      className="inline-flex min-h-[44px] items-center rounded-md px-3 font-mono text-sm font-medium text-[var(--accent-primary)] hover:bg-[var(--bg-subtle)]"
                      onClick={onToggleNav}
                    >
                      LinkedIn
                    </Link>
                  )}
                  {siteMetadata.github && (
                    <Link
                      href={siteMetadata.github}
                      className="inline-flex min-h-[44px] items-center rounded-md px-3 font-mono text-sm font-medium text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink-primary)]"
                      onClick={onToggleNav}
                    >
                      GitHub
                    </Link>
                  )}
                </div>
              </nav>
            </DialogPanel>
          </TransitionChild>
        </Dialog>
      </Transition>
    </>
  )
}

export default MobileNav
