import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import { createSession, deleteSession } from '@/lib/actions/sessions'

export default async function AdminSessionsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: courseData } = await supabase.from('courses').select('*').eq('id', id).single()
  const course = courseData as import('@/types/database').Course | null
  if (!course) notFound()

  const { data: sessionsData } = await supabase
    .from('sessions')
    .select('*')
    .eq('course_id', id)
    .order('starts_at', { ascending: true })
  const sessions = sessionsData as import('@/types/database').Session[] | null

  return (
    <div className="max-w-3xl">
      <h1 className="font-[var(--font-cormorant)] text-3xl font-light text-[var(--color-primary)] mb-2">
        Sessions — {course.title}
      </h1>
      <p className="text-xs text-[var(--color-text-muted)] mb-8 uppercase tracking-widest">
        Capacité par défaut : {course.capacity} places
      </p>

      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <h2 className="font-[var(--font-playfair)] text-lg text-[var(--color-text)] mb-4">
            Sessions existantes
          </h2>
          {!sessions?.length ? (
            <p className="text-[var(--color-text-muted)] text-sm">Aucune session pour ce cours.</p>
          ) : (
            <ul className="space-y-2">
              {sessions.map(session => (
                <li key={session.id}
                  className="flex items-center justify-between p-3 bg-[var(--color-surface)] border border-[var(--color-border)] text-sm">
                  <div>
                    <p className="text-[var(--color-text)]">
                      {format(new Date(session.starts_at), "d MMM 'à' HH:mm", { locale: fr })}
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)]">
                      {session.location} · {session.spots_left} places
                    </p>
                  </div>
                  <form action={deleteSession.bind(null, session.id, id)}>
                    <Button type="submit" variant="ghost" size="sm" className="text-red-500 text-xs">
                      Supprimer
                    </Button>
                  </form>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <h2 className="font-[var(--font-playfair)] text-lg text-[var(--color-text)] mb-4">
            Ajouter une session
          </h2>
          <form action={createSession} className="space-y-4">
            <input type="hidden" name="course_id" value={id} />
            {[
              { id: 'starts_at', label: 'Début', type: 'datetime-local' },
              { id: 'ends_at', label: 'Fin', type: 'datetime-local' },
            ].map(field => (
              <div key={field.id} className="space-y-1.5">
                <Label htmlFor={field.id} className="text-xs tracking-widest uppercase">{field.label}</Label>
                <Input id={field.id} name={field.id} type={field.type}
                  className="border-[var(--color-border)]" required />
              </div>
            ))}
            <div className="space-y-1.5">
              <Label htmlFor="location" className="text-xs tracking-widest uppercase">Lieu</Label>
              <Input id="location" name="location" defaultValue="Studio"
                className="border-[var(--color-border)]" required />
            </div>
            <Button type="submit"
              className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-[var(--color-background)] text-xs tracking-widest uppercase w-full">
              Créer la session
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
