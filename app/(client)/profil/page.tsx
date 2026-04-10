import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function ProfilPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/connexion')
  const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single()

  return (
    <div className="max-w-lg">
      <h1 className="font-[var(--font-cormorant)] text-4xl font-light text-[var(--color-primary)] mb-8">Mon profil</h1>
      <div className="bg-[var(--color-surface)] border border-[var(--color-border)] p-6 space-y-3">
        <div>
          <span className="text-xs tracking-widest uppercase text-[var(--color-text-muted)]">Nom</span>
          <p className="mt-1">{profile?.full_name}</p>
        </div>
        <div>
          <span className="text-xs tracking-widest uppercase text-[var(--color-text-muted)]">Email</span>
          <p className="mt-1">{user.email}</p>
        </div>
      </div>
    </div>
  )
}
