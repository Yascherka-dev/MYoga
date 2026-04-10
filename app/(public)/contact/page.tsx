'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

export default function ContactPage() {
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    const form = new FormData(e.currentTarget)

    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: form.get('name'),
        email: form.get('email'),
        message: form.get('message'),
      }),
    })

    if (res.ok) {
      toast.success('Message envoyé !')
      ;(e.target as HTMLFormElement).reset()
    } else {
      const data = await res.json()
      toast.error(data.error ?? "Erreur lors de l'envoi")
    }
    setLoading(false)
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <div className="grid md:grid-cols-2 gap-16 items-start">

        {/* Infos */}
        <div>
          <p className="text-xs tracking-[0.4em] uppercase mb-4" style={{ color: 'var(--color-accent)' }}>
            Nous contacter
          </p>
          <h1 className="font-[var(--font-cormorant)] text-5xl font-light mb-8"
            style={{ color: 'var(--color-text)' }}>
            Contact
          </h1>
          <div className="space-y-6">
            {[
              { label: 'Email', value: process.env.NEXT_PUBLIC_STUDIO_EMAIL ?? 'contact@myoga.fr' },
              { label: 'Adresse', value: 'Paris 11e, France' },
              { label: 'Horaires', value: 'Lun–Sam · 7h–21h' },
            ].map(item => (
              <div key={item.label}>
                <p className="text-xs tracking-widest uppercase mb-1" style={{ color: 'var(--color-accent)' }}>
                  {item.label}
                </p>
                <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Formulaire */}
        <div className="p-8 rounded-2xl border" style={{ background: 'white', borderColor: 'var(--color-border)' }}>
          <form onSubmit={handleSubmit} className="space-y-5">
            {[
              { id: 'name', label: 'Nom', type: 'text' },
              { id: 'email', label: 'Email', type: 'email' },
            ].map(field => (
              <div key={field.id} className="space-y-1.5">
                <Label htmlFor={field.id} className="text-xs tracking-widest uppercase">{field.label}</Label>
                <Input id={field.id} name={field.id} type={field.type} required className="rounded-lg" />
              </div>
            ))}
            <div className="space-y-1.5">
              <Label htmlFor="message" className="text-xs tracking-widest uppercase">Message</Label>
              <Textarea id="message" name="message" rows={5} required className="rounded-lg" />
            </div>
            <button type="submit" disabled={loading}
              className="w-full py-3 rounded-full text-xs tracking-widest uppercase transition-opacity hover:opacity-80 disabled:opacity-50"
              style={{ background: 'var(--color-primary)', color: 'white' }}>
              {loading ? 'Envoi...' : 'Envoyer'}
            </button>
          </form>
        </div>

      </div>
    </div>
  )
}
