import Link from 'next/link'

export default function Footer() {
  return (
    <footer style={{ background: 'var(--color-primary-dark)' }}>
      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h3 className="font-[var(--font-cormorant)] text-2xl tracking-[0.2em] uppercase mb-4"
            style={{ color: 'var(--color-accent)' }}>
            {process.env.NEXT_PUBLIC_STUDIO_NAME}
          </h3>
          <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.45)' }}>
            Un espace dédié à votre pratique, votre bien-être et votre transformation intérieure.
          </p>
        </div>

        <div>
          <h4 className="text-xs tracking-[0.3em] uppercase mb-5" style={{ color: 'var(--color-accent)' }}>
            Navigation
          </h4>
          <ul className="space-y-3">
            {[
              { href: '/cours', label: 'Nos cours' },
              { href: '/a-propos', label: 'À propos' },
              { href: '/contact', label: 'Contact' },
            ].map(link => (
              <li key={link.href}>
                <Link href={link.href}
                  className="text-sm transition-opacity hover:opacity-60"
                  style={{ color: 'rgba(255,255,255,0.55)' }}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs tracking-[0.3em] uppercase mb-5" style={{ color: 'var(--color-accent)' }}>
            Contact
          </h4>
          <address className="not-italic text-sm space-y-2" style={{ color: 'rgba(255,255,255,0.55)' }}>
            <p>{process.env.NEXT_PUBLIC_STUDIO_EMAIL}</p>
            <p>Paris, France</p>
          </address>
        </div>
      </div>

      <div className="py-5 text-center" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <p className="text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>
          © {new Date().getFullYear()} {process.env.NEXT_PUBLIC_STUDIO_NAME}. Tous droits réservés.
        </p>
      </div>
    </footer>
  )
}
