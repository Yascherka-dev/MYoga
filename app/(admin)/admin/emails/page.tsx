'use client'
import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

export default function AdminEmailsPage() {
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    toast.info('Fonctionnalité disponible prochainement.')
    setLoading(false)
  }

  return (
    <div className="max-w-2xl">
      <h1 className="font-[var(--font-cormorant)] text-4xl font-light text-[var(--color-primary)] mb-8">Envoyer un email</h1>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-1.5">
          <Label className="text-xs tracking-widest uppercase">Objet</Label>
          <Input name="subject" className="border-[var(--color-border)]" required />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs tracking-widest uppercase">Message</Label>
          <Textarea name="message" rows={8} className="border-[var(--color-border)]" required />
        </div>
        <Button type="submit" disabled={loading}
          className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-[var(--color-background)] tracking-widest uppercase">
          {loading ? 'Envoi...' : 'Envoyer à tous les membres'}
        </Button>
      </form>
    </div>
  )
}
