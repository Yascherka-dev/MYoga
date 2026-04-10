'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { createCourse } from '@/lib/actions/courses'

const CATEGORIES = ['Hatha', 'Vinyasa', 'Yin', 'Restaurateur', 'Kundalini', 'Ashtanga', 'Nidra']
const LEVELS = ['débutant', 'intermédiaire', 'avancé'] as const

export default function NouveauCoursPage() {
  const [loading, setLoading] = useState(false)
  const [level, setLevel] = useState<typeof LEVELS[number]>('débutant')
  const [category, setCategory] = useState(CATEGORIES[0])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    const form = new FormData(e.currentTarget)

    const result = await createCourse({
      title: form.get('title') as string,
      description: form.get('description') as string,
      category,
      instructor: form.get('instructor') as string,
      duration_min: Number(form.get('duration_min')),
      capacity: Number(form.get('capacity')),
      price: Number(form.get('price')),
      level,
      image_url: form.get('image_url') as string,
    })

    if (result?.error) {
      toast.error(result.error)
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl">
      <h1 className="font-[var(--font-cormorant)] text-4xl font-light text-[var(--color-primary)] mb-8">
        Nouveau cours
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        {[
          { id: 'title', label: 'Titre', type: 'text' },
          { id: 'instructor', label: 'Instructeur', type: 'text' },
          { id: 'image_url', label: "URL de l'image (optionnel)", type: 'url' },
        ].map(field => (
          <div key={field.id} className="space-y-1.5">
            <Label htmlFor={field.id} className="text-xs tracking-widest uppercase">{field.label}</Label>
            <Input id={field.id} name={field.id} type={field.type}
              className="border-[var(--color-border)]" required={field.id !== 'image_url'} />
          </div>
        ))}

        <div className="space-y-1.5">
          <Label className="text-xs tracking-widest uppercase">Description</Label>
          <Textarea name="description" rows={4} className="border-[var(--color-border)]" required />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label className="text-xs tracking-widest uppercase">Catégorie</Label>
            <Select value={category} onValueChange={(v) => v && setCategory(v)}>
              <SelectTrigger className="border-[var(--color-border)]"><SelectValue /></SelectTrigger>
              <SelectContent>{CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs tracking-widest uppercase">Niveau</Label>
            <Select value={level} onValueChange={(v) => setLevel(v as typeof LEVELS[number])}>
              <SelectTrigger className="border-[var(--color-border)]"><SelectValue /></SelectTrigger>
              <SelectContent>{LEVELS.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}</SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {[
            { id: 'duration_min', label: 'Durée (min)', placeholder: '60' },
            { id: 'capacity', label: 'Capacité', placeholder: '12' },
            { id: 'price', label: 'Prix (€)', placeholder: '25' },
          ].map(field => (
            <div key={field.id} className="space-y-1.5">
              <Label htmlFor={field.id} className="text-xs tracking-widest uppercase">{field.label}</Label>
              <Input id={field.id} name={field.id} type="number" step={field.id === 'price' ? '0.01' : '1'}
                placeholder={field.placeholder} className="border-[var(--color-border)]" required />
            </div>
          ))}
        </div>

        <Button type="submit" disabled={loading}
          className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-[var(--color-background)] tracking-widest uppercase">
          {loading ? 'Création...' : 'Créer le cours'}
        </Button>
      </form>
    </div>
  )
}
