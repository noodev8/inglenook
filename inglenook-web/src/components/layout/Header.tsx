'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Badge } from '@/components/brand/Badge'
import { Close, Menu, Phone } from '@/components/ui/Icons'
import { navigation } from './navigation'
import { telHref } from '@/lib/format'

interface HeaderProps {
  phone: string
}

export function Header({ phone }: HeaderProps) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [lastPath, setLastPath] = useState(pathname)

  // Close the mobile menu whenever the route changes.
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))
  const tel = telHref(phone)

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        open
          ? 'bg-cream-50 shadow-[0_1px_0_rgba(22,32,27,0.08)]'
          : scrolled
            ? 'bg-cream-50/90 shadow-[0_1px_0_rgba(22,32,27,0.08)] backdrop-blur-md'
            : 'bg-cream-100'
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3" aria-label="The Inglenook Café, home">
          <Badge className="h-12 w-12 shrink-0 transition-transform duration-500 hover:rotate-[-12deg]" />
          <span className="flex flex-col whitespace-nowrap leading-none">
            <span className="text-[1.3rem] font-extrabold tracking-tight">The Inglenook</span>
            <span className="mt-1 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-forest-700">
              Café · Welshpool
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={`relative whitespace-nowrap rounded-full px-3 py-2 text-[0.95rem] xl:px-4 font-medium transition-colors ${
                    isActive(item.href) ? 'bg-forest-800 text-cream-50' : 'text-ink hover:bg-ink/5'
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={tel} className="btn-yolk hidden whitespace-nowrap !py-2.5 sm:inline-flex lg:hidden xl:inline-flex">
            <Phone className="h-4 w-4" />
            {phone}
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-forest-800 text-cream-50 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <Close className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu. The header drops backdrop-blur while this is open: a
          backdrop-filter would make the header the containing block for this
          fixed panel and squash it to zero height. */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[72px] overflow-y-auto bg-forest-900 text-cream-50 lg:hidden"
      >
        <nav aria-label="Mobile" className="container-x flex min-h-full flex-col justify-between py-8">
          <ul className="space-y-1">
            {navigation.map((item, i) => (
              <li key={item.href} className="motion-safe:animate-rise" style={{ animationDelay: `${i * 50}ms` }}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className="flex items-baseline justify-between border-b border-cream-50/10 py-4 text-4xl font-bold tracking-tight"
                >
                  <span className={isActive(item.href) ? 'text-yolk-400' : ''}>{item.name}</span>
                  <span className="font-serif text-lg font-normal italic text-cream-100/60">{item.blurb}</span>
                </Link>
              </li>
            ))}
          </ul>
          <a href={tel} className="btn-yolk mt-10 w-full !py-4 text-lg">
            <Phone className="h-5 w-5" />
            Call {phone}
          </a>
        </nav>
      </div>
    </header>
  )
}
