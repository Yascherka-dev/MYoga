'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

interface NavbarClientProps {
  studioName: string
  user: { role: string | null; fullName: string | null } | null
  onLogout: () => Promise<void>
}

export default function NavbarClient({ studioName, user, onLogout }: NavbarClientProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
      <nav
        className="max-w-5xl mx-auto flex items-center justify-between px-6 py-3 bg-white rounded-[40px] transition-shadow duration-300"
        style={{ boxShadow: scrolled ? '0 4px 24px rgba(61,10,19,0.12)' : '0 2px 12px rgba(61,10,19,0.07)' }}
      >
        <Link href="/"
          className="font-[var(--font-cormorant)] text-xl tracking-[0.2em] uppercase"
          style={{ color: 'var(--color-primary)' }}>
          {studioName}
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {[
            { href: '/cours', label: 'Cours' },
            { href: '/a-propos', label: 'À propos' },
            { href: '/contact', label: 'Contact' },
          ].map(link => (
            <Link key={link.href} href={link.href}
              className="text-xs tracking-[0.15em] uppercase transition-opacity hover:opacity-60"
              style={{ color: 'var(--color-text-muted)' }}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {user ? (
            <>
              {user.role === 'admin' && (
                <Link href="/admin/dashboard"
                  className="text-xs tracking-widest uppercase px-4 py-2 rounded-full border transition-opacity hover:opacity-70"
                  style={{ borderColor: 'var(--color-accent)', color: 'var(--color-accent)' }}>
                  Admin
                </Link>
              )}
              <Link href="/dashboard"
                className="text-xs tracking-widest uppercase px-4 py-2 rounded-full border transition-opacity hover:opacity-70"
                style={{ borderColor: 'var(--color-primary)', color: 'var(--color-primary)' }}>
                Mon espace
              </Link>
              <form action={onLogout}>
                <button type="submit"
                  className="text-xs tracking-widest uppercase px-3 py-1.5 transition-opacity hover:opacity-60"
                  style={{ color: 'var(--color-text-muted)' }}>
                  Déco
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/connexion"
                className="text-xs tracking-widest uppercase px-3 py-1.5 transition-opacity hover:opacity-60"
                style={{ color: 'var(--color-text-muted)' }}>
                Connexion
              </Link>
              <Link href="/inscription"
                className="text-xs tracking-widest uppercase px-5 py-2 rounded-full transition-opacity hover:opacity-80"
                style={{ background: 'var(--color-primary)', color: 'white' }}>
                Réserver
              </Link>
            </>
          )}
          <button className="md:hidden ml-2 flex flex-col gap-1 p-1"
            onClick={() => setMobileOpen(v => !v)} aria-label="Menu">
            <span className="block w-5 h-0.5" style={{ background: 'var(--color-primary)' }} />
            <span className="block w-5 h-0.5" style={{ background: 'var(--color-primary)' }} />
            <span className="block w-5 h-0.5" style={{ background: 'var(--color-primary)' }} />
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden max-w-5xl mx-auto mt-2 bg-white rounded-2xl px-6 py-4 flex flex-col gap-4"
          style={{ boxShadow: '0 4px 24px rgba(61,10,19,0.10)' }}>
          {[
            { href: '/cours', label: 'Cours' },
            { href: '/a-propos', label: 'À propos' },
            { href: '/contact', label: 'Contact' },
          ].map(link => (
            <Link key={link.href} href={link.href}
              className="text-sm tracking-widest uppercase"
              style={{ color: 'var(--color-text)' }}
              onClick={() => setMobileOpen(false)}>
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}
