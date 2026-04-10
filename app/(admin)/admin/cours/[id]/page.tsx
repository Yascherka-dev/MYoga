'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { updateCourse } from '@/lib/actions/courses'
import { createClient } from '@/lib/supabase/client'
import { DEFAULT_COURSE_CONTENT } from '@/lib/course-content'
import type { Course } from '@/types/database'

const CATEGORIES = ['Hatha', 'Vinyasa', 'Yin', 'Restaurateur', 'Kundalini', 'Ashtanga', 'Nidra']
const LEVELS = ['débutant', 'intermédiaire', 'avancé'] as const

export default function EditCoursPage() {
  const { id } = useParams<{ id: string }>()
  const [loading, setLoading] = useState(false)
  const [course, setCourse] = useState<Course | null>(null)
  const [level, setLevel] = useState<typeof LEVELS[number]>('débutant')
  const [category, setCategory] = useState(CATEGORIES[0])
  const [benefits, setBenefits] = useState('')
  const [beforeTips, setBeforeTips] = useState('')
  const [duringSteps, setDuringSteps] = useState('')
  const [afterTips, setAfterTips] = useState('')

  useEffect(() => {
    const supabase = createClient()
    supabase.from('courses').select('*').eq('id', id).single().then(({ data }) => {
      const c = data as Course | null
      if (c) {
        setCourse(c)
        setLevel(c.level as typeof LEVELS[number])
        setCategory(c.category)

        const defaults = DEFAULT_COURSE_CONTENT[c.category]
        setBenefits(
          c.benefits
            ? (c.benefits as Array<{ icon: string; label: string }>).map(b => `${b.icon} ${b.label}`).join('\n')
            : defaults?.benefits.map(b => `${b.icon} ${b.label}`).join('\n') ?? ''
        )
        setBeforeTips(
          c.before_tips
            ? (c.before_tips as string[]).join('\n')
            : defaults?.before.join('\n') ?? ''
        )
        setDuringSteps(
          c.during_steps
            ? (c.during_steps as string[]).join('\n')
            : defaults?.during.join('\n') ?? ''
        )
        setAfterTips(
          c.after_tips
            ? (c.after_tips as string[]).join('\n')
            : defaults?.after.join('\n') ?? ''
        )
      }
    })
  }, [id])

  function resetToDefaults(field: 'benefits' | 'before' | 'during' | 'after') {
    const defaults = DEFAULT_COURSE_CONTENT[category]
    if (!defaults) return
    if (field === 'benefits') setBenefits(defaults.benefits.map(b => `${b.icon} ${b.label}`).join('\n'))
    if (field === 'before') setBeforeTips(defaults.before.join('\n'))
    if (field === 'during') setDuringSteps(defaults.during.join('\n'))
    if (field === 'after') setAfterTips(defaults.after.join('\n'))
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    const form = new FormData(e.currentTarget)

    const parsedBenefits = benefits.split('\n').filter(Boolean).map(line => {
      const match = line.match(/^(\S+)\s+(.+)$/)
      return match ? { icon: match[1], label: match[2] } : { icon: '·', label: line }
    })

    const result = await updateCourse(id, {
      title: form.get('title') as string,
      description: form.get('description') as string,
      category,
      instructor: form.get('instructor') as string,
      duration_min: Number(form.get('duration_min')),
      capacity: Number(form.get('capacity')),
      price: Number(form.get('price')),
      level,
      image_url: form.get('image_url') as string,
      benefits: parsedBenefits,
      before_tips: beforeTips.split('\n').filter(Boolean),
      during_steps: duringSteps.split('\n').filter(Boolean),
      after_tips: afterTips.split('\n').filter(Boolean),
    })

    if (result?.error) {
      toast.error(result.error)
      setLoading(false)
    }
  }

  if (!course) return <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>Chargement...</p>

  const contentFields = [
    { label: 'Bienfaits (un par ligne : emoji label)', field: 'benefits' as const, value: benefits, onChange: setBenefits, rows: 5, hint: 'Ex: 🧘 Flexibilité' },
    { label: 'Conseils avant la séance', field: 'before' as const, value: beforeTips, onChange: setBeforeTips, rows: 4, hint: 'Un conseil par ligne' },
    { label: 'Déroulé du cours', field: 'during' as const, value: duringSteps, onChange: setDuringSteps, rows: 3, hint: 'Ex: 10 min — Échauffement' },
    { label: 'Conseils après la séance', field: 'after' as const, value: afterTips, onChange: setAfterTips, rows: 4, hint: 'Un conseil par ligne' },
  ]

  return (
    <div className="max-w-2xl">
      <h1 className="font-[var(--font-cormorant)] text-4xl font-light mb-8"
        style={{ color: 'var(--color-primary)' }}>
        Modifier le cours
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        {[
          { id: 'title', label: 'Titre', type: 'text', defaultValue: course.title },
          { id: 'instructor', label: 'Instructeur', type: 'text', defaultValue: course.instructor },
          { id: 'image_url', label: "URL de l'image (optionnel)", type: 'url', defaultValue: course.image_url ?? '' },
        ].map(field => (
          <div key={field.id} className="space-y-1.5">
            <Label htmlFor={field.id} className="text-xs tracking-widest uppercase">{field.label}</Label>
            <Input id={field.id} name={field.id} type={field.type} defaultValue={field.defaultValue}
              className="rounded-lg" required={field.id !== 'image_url'} />
          </div>
        ))}

        <div className="space-y-1.5">
          <Label className="text-xs tracking-widest uppercase">Description</Label>
          <Textarea name="description" rows={4} defaultValue={course.description} className="rounded-lg" required />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label className="text-xs tracking-widest uppercase">Catégorie</Label>
            <Select value={category} onValueChange={v => v && setCategory(v)}>
              <SelectTrigger className="rounded-lg"><SelectValue /></SelectTrigger>
              <SelectContent>{CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs tracking-widest uppercase">Niveau</Label>
            <Select value={level} onValueChange={v => setLevel(v as typeof LEVELS[number])}>
              <SelectTrigger className="rounded-lg"><SelectValue /></SelectTrigger>
              <SelectContent>{LEVELS.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}</SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {[
            { id: 'duration_min', label: 'Durée (min)', defaultValue: course.duration_min },
            { id: 'capacity', label: 'Capacité', defaultValue: course.capacity },
            { id: 'price', label: 'Prix (€)', defaultValue: course.price },
          ].map(field => (
            <div key={field.id} className="space-y-1.5">
              <Label htmlFor={field.id} className="text-xs tracking-widest uppercase">{field.label}</Label>
              <Input id={field.id} name={field.id} type="number" step={field.id === 'price' ? '0.01' : '1'}
                defaultValue={field.defaultValue} className="rounded-lg" required />
            </div>
          ))}
        </div>

        {/* Section contenu */}
        <div className="rounded-2xl border p-6 space-y-5 mt-4"
          style={{ borderColor: 'var(--color-border)', background: 'var(--color-surface)' }}>
          <div>
            <h2 className="font-[var(--font-playfair)] text-lg mb-1" style={{ color: 'var(--color-text)' }}>
              Contenu de la page cours
            </h2>
            <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
              Pré-rempli selon la catégorie. Modifiez pour personnaliser ce cours.
            </p>
          </div>

          {contentFields.map(f => (
            <div key={f.field} className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label className="text-xs tracking-widest uppercase">{f.label}</Label>
                <button type="button" onClick={() => resetToDefaults(f.field)}
                  className="text-xs transition-opacity hover:opacity-60"
                  style={{ color: 'var(--color-accent)' }}>
                  Réinitialiser
                </button>
              </div>
              <Textarea rows={f.rows} value={f.value} onChange={e => f.onChange(e.target.value)}
                placeholder={f.hint} className="rounded-lg font-mono text-xs" />
            </div>
          ))}
        </div>

        <Button type="submit" disabled={loading}
          className="rounded-full tracking-widest uppercase"
          style={{ background: 'var(--color-primary)', color: 'white' }}>
          {loading ? 'Enregistrement...' : 'Enregistrer'}
        </Button>
      </form>
    </div>
  )
}
