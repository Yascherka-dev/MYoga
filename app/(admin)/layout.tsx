import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

const adminLinks = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: '◈' },
  { href: '/admin/cours', label: 'Cours', icon: '◎' },
  { href: '/admin/inscriptions', label: 'Inscriptions', icon: '◇' },
  { href: '/admin/clients', label: 'Clients', icon: '○' },
  { href: '/admin/paiements', label: 'Paiements', icon: '◆' },
  { href: '/admin/emails', label: 'Emails', icon: '◉' },
]

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/connexion')

  const { data: profileData } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  const profile = profileData as { role: string } | null
  if (profile?.role !== 'admin') redirect('/dashboard')

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--color-surface)' }}>
      {/* Sidebar */}
      <aside className="w-60 shrink-0 min-h-screen flex flex-col"
        style={{ background: 'var(--color-primary-dark)' }}>

        {/* Logo */}
        <div className="px-6 py-7 border-b" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          <Link href="/admin/dashboard"
            className="font-[var(--font-cormorant)] text-xl tracking-[0.2em] uppercase block"
            style={{ color: 'var(--color-accent)' }}>
            {process.env.NEXT_PUBLIC_STUDIO_NAME}
          </Link>
          <span className="text-xs tracking-[0.3em] uppercase mt-1 block"
            style={{ color: 'rgba(255,255,255,0.3)' }}>
            Administration
          </span>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {adminLinks.map(link => (
            <Link key={link.href} href={link.href}
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs tracking-widest uppercase transition-all hover:bg-white/10"
              style={{ color: 'rgba(255,255,255,0.65)' }}>
              <span style={{ color: 'var(--color-accent)', fontSize: '10px' }}>{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-6 py-5 border-t" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          <Link href="/"
            className="text-xs tracking-widest uppercase transition-opacity hover:opacity-60 flex items-center gap-2"
            style={{ color: 'rgba(255,255,255,0.4)' }}>
            ← Site public
          </Link>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto">
        {/* Top bar */}
        <div className="px-8 py-5 border-b bg-white"
          style={{ borderColor: 'var(--color-border)' }}>
          <p className="text-xs tracking-widest uppercase" style={{ color: 'var(--color-text-muted)' }}>
            Espace administration
          </p>
        </div>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
