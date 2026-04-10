import { createClient } from '@/lib/supabase/server'
import Hero from '@/components/public/Hero'
import CourseCard from '@/components/public/CourseCard'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export const revalidate = 300

export default async function HomePage() {
  const supabase = await createClient()
  const { data: featuredCourses } = await supabase
    .from('courses')
    .select('*')
    .eq('is_active', true)
    .limit(3)
    .order('created_at', { ascending: false })

  return (
    <>
      <Hero />

      {/* Cours mis en avant */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-12">
          <p className="text-[var(--color-accent)] text-xs tracking-[0.3em] uppercase mb-3">Notre pratique</p>
          <h2 className="font-[var(--font-cormorant)] text-5xl font-light text-[var(--color-primary)]">
            Cours à l&apos;affiche
          </h2>
          <div className="h-px w-16 bg-[var(--color-accent)] mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          {featuredCourses?.map(course => <CourseCard key={course.id} course={course} />)}
        </div>

        <div className="text-center">
          <Link href="/cours">
            <Button variant="outline"
              className="border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-[var(--color-background)] tracking-widest uppercase px-10">
              Voir tous les cours
            </Button>
          </Link>
        </div>
      </section>

      {/* Section philosophie */}
      <section className="bg-[var(--color-primary-dark)] py-24">
        <div className="max-w-3xl mx-auto text-center px-6">
          <p className="text-[var(--color-accent)] text-xs tracking-[0.3em] uppercase mb-6">Notre philosophie</p>
          <blockquote className="font-[var(--font-cormorant)] text-3xl md:text-4xl font-light text-[var(--color-background)] leading-relaxed">
            &ldquo;Le yoga est le voyage de soi, à travers soi, vers soi.&rdquo;
          </blockquote>
          <div className="h-px w-16 bg-[var(--color-accent)] mx-auto mt-8" />
        </div>
      </section>

      {/* Section partenaires */}
      <section className="py-20 border-y" style={{ borderColor: 'var(--color-border)' }}>
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-center text-xs tracking-[0.3em] uppercase mb-10"
            style={{ color: 'var(--color-text-muted)' }}>
            Nos partenaires équipement
          </p>
          <div className="flex flex-wrap items-center justify-center gap-10">
            {[
              { name: 'Lululemon', desc: 'Vêtements de yoga' },
              { name: 'Manduka', desc: 'Tapis & accessoires' },
              { name: 'Gaiam', desc: 'Équipement bien-être' },
              { name: 'Alo Yoga', desc: 'Tenues premium' },
              { name: 'Jade Yoga', desc: 'Tapis écologiques' },
            ].map(brand => (
              <div key={brand.name} className="text-center group cursor-pointer">
                <p className="font-[var(--font-playfair)] text-lg font-medium tracking-wide transition-colors group-hover:opacity-70"
                  style={{ color: 'var(--color-text-muted)' }}>
                  {brand.name}
                </p>
                <p className="text-xs mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color: 'var(--color-accent)' }}>
                  {brand.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bannière promo */}
      <section className="py-16" style={{ background: 'var(--color-surface)' }}>
        <div className="max-w-5xl mx-auto px-6">
          <div className="rounded-2xl overflow-hidden flex flex-col md:flex-row"
            style={{ background: 'var(--color-primary)' }}>
            <div className="flex-1 px-10 py-12 flex flex-col justify-center">
              <span className="text-xs tracking-[0.3em] uppercase mb-4 block"
                style={{ color: 'var(--color-accent)' }}>
                Offre découverte
              </span>
              <h3 className="font-[var(--font-cormorant)] text-4xl font-light mb-4"
                style={{ color: 'white' }}>
                Première séance<br />
                <em style={{ color: 'var(--color-accent)' }}>offerte</em>
              </h3>
              <p className="text-sm mb-8 leading-relaxed max-w-sm"
                style={{ color: 'rgba(255,255,255,0.65)' }}>
                Découvrez notre studio sans engagement. Choisissez le cours qui vous attire et venez vivre l'expérience Myoga.
              </p>
              <Link href="/inscription">
                <span className="inline-flex items-center px-8 py-3 rounded-full text-xs tracking-widest uppercase font-medium transition-opacity hover:opacity-80 cursor-pointer"
                  style={{ background: 'var(--color-accent)', color: 'var(--color-primary-dark)' }}>
                  J'en profite
                </span>
              </Link>
            </div>
            <div className="hidden md:flex flex-col justify-center px-10 py-12 gap-6"
              style={{ borderLeft: '1px solid rgba(255,255,255,0.1)' }}>
              {[
                { emoji: '🧘', text: 'Tous niveaux acceptés' },
                { emoji: '📍', text: 'Paris 11e' },
                { emoji: '✨', text: 'Petits groupes — 10 à 15 pers.' },
                { emoji: '🎋', text: 'Matériel fourni' },
              ].map(item => (
                <div key={item.text} className="flex items-center gap-3">
                  <span className="text-xl">{item.emoji}</span>
                  <span className="text-sm" style={{ color: 'rgba(255,255,255,0.75)' }}>
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA inscription */}
      <section className="max-w-2xl mx-auto text-center px-6 py-24">
        <h2 className="font-[var(--font-cormorant)] text-4xl font-light text-[var(--color-primary)] mb-4">
          Commencez votre pratique
        </h2>
        <p className="text-[var(--color-text-muted)] mb-8 leading-relaxed">
          Rejoignez notre communauté et découvrez des cours adaptés à tous les niveaux, dans un espace bienveillant et raffiné.
        </p>
        <Link href="/inscription">
          <Button size="lg"
            className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-[var(--color-background)] tracking-widest uppercase px-12">
            Créer mon compte
          </Button>
        </Link>
      </section>
    </>
  )
}
