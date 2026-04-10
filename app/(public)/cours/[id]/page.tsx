import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import { getCourseContent } from '@/lib/course-content'

export default async function CourseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: course } = await supabase
    .from('courses')
    .select('*')
    .eq('id', id)
    .eq('is_active', true)
    .single()

  if (!course) notFound()

  const { data: sessions } = await supabase
    .from('sessions')
    .select('*')
    .eq('course_id', id)
    .gte('starts_at', new Date().toISOString())
    .order('starts_at', { ascending: true })

  const { data: { user } } = await supabase.auth.getUser()

  const content = getCourseContent(course.category, {
    benefits: course.benefits as Array<{ icon: string; label: string }> | null,
    before: course.before_tips as string[] | null,
    during: course.during_steps as string[] | null,
    after: course.after_tips as string[] | null,
  })

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">

      {/* Hero */}
      <div className="grid md:grid-cols-2 gap-10 mb-16">
        <div className="relative aspect-square overflow-hidden rounded-xl">
          {course.image_url ? (
            <Image src={course.image_url} alt={course.title} fill
              className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
          ) : (
            <div className="w-full h-full flex items-center justify-center rounded-xl"
              style={{ background: 'var(--color-surface)' }}>
              <span className="font-[var(--font-cormorant)] text-8xl"
                style={{ color: 'var(--color-primary)', opacity: 0.2 }}>
                {course.category[0]}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center">
          <div className="flex gap-2 mb-3 flex-wrap">
            <span className="text-xs px-3 py-1 rounded-full"
              style={{ background: 'rgba(61,10,19,0.07)', color: 'var(--color-primary)' }}>
              {course.category}
            </span>
            <span className="text-xs px-3 py-1 rounded-full"
              style={{ background: 'rgba(155,107,32,0.10)', color: 'var(--color-accent)' }}>
              {course.level}
            </span>
          </div>
          <h1 className="font-[var(--font-cormorant)] text-4xl font-light mb-3"
            style={{ color: 'var(--color-text)' }}>
            {course.title}
          </h1>
          <p className="text-sm mb-6 leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
            {course.description}
          </p>
          <dl className="grid grid-cols-2 gap-3 text-sm">
            {[
              { label: 'Instructeur', value: course.instructor },
              { label: 'Durée', value: `${course.duration_min} min` },
              { label: 'Capacité', value: `${course.capacity} personnes` },
              { label: 'Tarif', value: `${course.price.toFixed(2)} €` },
            ].map(item => (
              <div key={item.label} className="p-3 rounded-lg border"
                style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
                <dt className="text-xs tracking-widest uppercase mb-1"
                  style={{ color: 'var(--color-text-muted)' }}>{item.label}</dt>
                <dd style={{ color: 'var(--color-text)' }}>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Sessions */}
      <section className="mb-16">
        <h2 className="font-[var(--font-cormorant)] text-2xl font-light mb-6"
          style={{ color: 'var(--color-text)' }}>
          Prochaines sessions
        </h2>
        {!sessions?.length ? (
          <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
            Aucune session disponible pour le moment.
          </p>
        ) : (
          <ul className="space-y-3">
            {sessions.map(session => (
              <li key={session.id}
                className="flex items-center justify-between p-4 rounded-xl border"
                style={{ borderColor: 'var(--color-border)', background: 'white' }}>
                <div>
                  <p className="text-sm font-medium" style={{ color: 'var(--color-text)' }}>
                    {format(new Date(session.starts_at), "EEEE d MMMM 'à' HH'h'mm", { locale: fr })}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
                    {session.location} · {session.spots_left > 0
                      ? `${session.spots_left} place${session.spots_left > 1 ? 's' : ''}`
                      : 'Complet'}
                  </p>
                </div>
                {session.spots_left > 0 ? (
                  user ? (
                    <Link href={`/api/stripe/checkout?session_id=${session.id}`}>
                      <button className="px-5 py-2 rounded-full text-xs tracking-widest uppercase transition-opacity hover:opacity-80"
                        style={{ background: 'var(--color-primary)', color: 'white' }}>
                        Réserver
                      </button>
                    </Link>
                  ) : (
                    <Link href={`/connexion?redirect=/cours/${course.id}`}>
                      <button className="px-5 py-2 rounded-full text-xs tracking-widest uppercase border transition-opacity hover:opacity-80"
                        style={{ borderColor: 'var(--color-primary)', color: 'var(--color-primary)' }}>
                        Se connecter
                      </button>
                    </Link>
                  )
                ) : (
                  <span className="text-xs uppercase tracking-widest"
                    style={{ color: 'var(--color-text-muted)' }}>Complet</span>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Bienfaits */}
      <section className="mb-16">
        <h2 className="font-[var(--font-cormorant)] text-2xl font-light mb-6"
          style={{ color: 'var(--color-text)' }}>
          Les bienfaits du {course.category} Yoga
        </h2>
        <div className="flex flex-wrap gap-3">
          {content.benefits.map(b => (
            <div key={b.label} className="flex items-center gap-2 px-4 py-2 rounded-full border text-sm"
              style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)', color: 'var(--color-text)' }}>
              <span>{b.icon}</span>
              <span>{b.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Avant / Déroulé / Après */}
      <section className="mb-16">
        <h2 className="font-[var(--font-cormorant)] text-2xl font-light mb-6"
          style={{ color: 'var(--color-text)' }}>
          Votre séance
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { title: 'Avant', items: content.before, accent: false },
            { title: 'Déroulé', items: content.during, accent: true },
            { title: 'Après', items: content.after, accent: false },
          ].map(col => (
            <div key={col.title} className="p-5 rounded-xl border"
              style={{
                background: col.accent ? 'rgba(61,10,19,0.03)' : 'var(--color-surface)',
                borderColor: col.accent ? 'rgba(61,10,19,0.12)' : 'var(--color-border)',
              }}>
              <h3 className="text-xs tracking-widest uppercase font-medium mb-4"
                style={{ color: 'var(--color-primary)' }}>
                {col.title}
              </h3>
              <ul className="space-y-2">
                {col.items.map((item, i) => (
                  <li key={i} className="text-sm leading-relaxed flex gap-2"
                    style={{ color: 'var(--color-text-muted)' }}>
                    <span style={{ color: 'var(--color-accent)' }}>·</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Partenaires */}
      <section>
        <h2 className="font-[var(--font-cormorant)] text-2xl font-light mb-6"
          style={{ color: 'var(--color-text)' }}>
          Équipement recommandé
        </h2>
        <div className="flex flex-wrap gap-3 items-center">
          {['Lululemon', 'Manduka', 'Gaiam', 'Alo Yoga'].map(brand => (
            <div key={brand} className="px-5 py-2 rounded-xl border text-sm font-medium tracking-wide"
              style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}>
              {brand}
            </div>
          ))}
          <div className="px-5 py-2 rounded-xl border text-sm tracking-wide cursor-pointer transition-opacity hover:opacity-70"
            style={{ borderColor: 'var(--color-accent)', color: 'var(--color-accent)', borderStyle: 'dashed' }}>
            + Devenir partenaire
          </div>
        </div>
      </section>

    </div>
  )
}
