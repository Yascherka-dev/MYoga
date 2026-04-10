'use client'

import { useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { login } from '@/lib/actions/auth'

function ConnexionForm() {
  const [loading, setLoading] = useState(false)
  const searchParams = useSearchParams()
  void searchParams

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    const form = new FormData(e.currentTarget)
    const result = await login({
      email: form.get('email') as string,
      password: form.get('password') as string,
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
        Bienvenue
      </h2>
      <p className="text-xs text-center mb-6 tracking-wide" style={{ color: 'var(--color-text-muted)' }}>
        Connectez-vous à votre espace
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        {[
          { id: 'email', label: 'Email', type: 'email' },
          { id: 'password', label: 'Mot de passe', type: 'password' },
        ].map(field => (
          <div key={field.id} className="space-y-1.5">
            <Label htmlFor={field.id} className="text-xs tracking-widest uppercase">{field.label}</Label>
            <Input id={field.id} name={field.id} type={field.type} required className="rounded-lg" />
          </div>
        ))}
        <button type="submit" disabled={loading}
          className="w-full py-3 rounded-full text-xs tracking-widest uppercase mt-2 transition-opacity hover:opacity-80 disabled:opacity-50"
          style={{ background: 'var(--color-primary)', color: 'white' }}>
          {loading ? 'Connexion...' : 'Se connecter'}
        </button>
      </form>
      <p className="text-center text-sm mt-5" style={{ color: 'var(--color-text-muted)' }}>
        Pas encore membre ?{' '}
        <Link href="/inscription" className="transition-opacity hover:opacity-70"
          style={{ color: 'var(--color-accent)' }}>
          S&apos;inscrire
        </Link>
      </p>
    </>
  )
}

export default function ConnexionPage() {
  return (
    <Suspense fallback={<div className="text-center text-sm" style={{ color: 'var(--color-text-muted)' }}>Chargement...</div>}>
      <ConnexionForm />
    </Suspense>
  )
}
