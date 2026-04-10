import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

const navLinks = [
  { href: '/dashboard', label: 'Tableau de bord' },
  { href: '/reservations', label: 'Réservations' },
  { href: '/profil', label: 'Profil' },
  { href: '/paiements', label: 'Paiements' },
]

export default async function ClientLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/connexion')

  const { data: profile } = await supabase.from('profiles').select('full_name').eq('id', user.id).single()

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-surface)' }}>
      {/* Header client */}
      <div className="bg-white border-b" style={{ borderColor: 'var(--color-border)' }}>
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/"
            className="font-[var(--font-cormorant)] text-xl tracking-[0.2em] uppercase"
            style={{ color: 'var(--color-primary)' }}>
            {process.env.NEXT_PUBLIC_STUDIO_NAME}
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href}
                className="text-xs tracking-widest uppercase transition-opacity hover:opacity-60"
                style={{ color: 'var(--color-text-muted)' }}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <p className="text-xs tracking-[0.3em] uppercase mb-8" style={{ color: 'var(--color-accent)' }}>
          Bonjour, {profile?.full_name}
        </p>
        {children}
      </div>
    </div>
  )
}
