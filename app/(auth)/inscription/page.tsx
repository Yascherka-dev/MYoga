'use client'

import { useState } from 'react'
import Link from 'next/link'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { signup } from '@/lib/actions/auth'

export default function InscriptionPage() {
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    const form = new FormData(e.currentTarget)
    const result = await signup({
      full_name: form.get('full_name') as string,
      email: form.get('email') as string,
      password: form.get('password') as string,
      confirm_password: form.get('confirm_password') as string,
    })
    if (result?.error) {
      toast.error(result.error)
      setLoading(false)
    }
  }

  return (
    <>
      <h2 className="font-[var(--font-cormorant)] text-2xl font-light text-center mb-1"
        style={{ color: 'var(--color-text)' }}>
        Créer un compte
      </h2>
      <p className="text-xs text-center mb-6 tracking-wide" style={{ color: 'var(--color-text-muted)' }}>
        Rejoignez notre communauté
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        {[
          { id: 'full_name', label: 'Nom complet', type: 'text' },
          { id: 'email', label: 'Email', type: 'email' },
          { id: 'password', label: 'Mot de passe', type: 'password' },
          { id: 'confirm_password', label: 'Confirmer le mot de passe', type: 'password' },
        ].map(field => (
          <div key={field.id} className="space-y-1.5">
            <Label htmlFor={field.id} className="text-xs tracking-widest uppercase">{field.label}</Label>
            <Input id={field.id} name={field.id} type={field.type} required className="rounded-lg" />
          </div>
        ))}
        <button type="submit" disabled={loading}
          className="w-full py-3 rounded-full text-xs tracking-widest uppercase mt-2 transition-opacity hover:opacity-80 disabled:opacity-50"
          style={{ background: 'var(--color-primary)', color: 'white' }}>
          {loading ? 'Création...' : 'Créer mon compte'}
        </button>
      </form>
      <p className="text-center text-sm mt-5" style={{ color: 'var(--color-text-muted)' }}>
        Déjà membre ?{' '}
        <Link href="/connexion" className="transition-opacity hover:opacity-70"
          style={{ color: 'var(--color-accent)' }}>
          Se connecter
        </Link>
      </p>
    </>
  )
}
