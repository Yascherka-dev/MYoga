import { createClient } from '@/lib/supabase/server'
import CourseCard from '@/components/public/CourseCard'

export const revalidate = 60

export default async function CoursPage({
  searchParams,
}: {
  searchParams: Promise<{ categorie?: string; niveau?: string }>
}) {
  const { categorie, niveau } = await searchParams
  const supabase = await createClient()

  let query = supabase
    .from('courses')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false })

  if (categorie) query = query.eq('category', categorie)
  if (niveau) query = query.eq('level', niveau)

  const { data: courses, error } = await query

  if (error) {
    return <div className="text-center py-20 text-[var(--color-text-muted)]">Erreur lors du chargement des cours.</div>
  }

  const { data: allCourses } = await supabase.from('courses').select('category, level').eq('is_active', true)
  const categories = [...new Set(allCourses?.map(c => c.category) ?? [])]
  const levels = ['débutant', 'intermédiaire', 'avancé']

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h1 className="font-[var(--font-cormorant)] text-5xl font-light text-[var(--color-primary)] mb-3">
          Nos Cours
        </h1>
        <div className="h-px w-16 bg-[var(--color-accent)] mx-auto" />
      </div>

      <div className="flex flex-wrap gap-3 mb-10">
        <a href="/cours"
          className={`px-4 py-2 text-xs tracking-widest uppercase border transition-colors ${!categorie && !niveau ? 'bg-[var(--color-primary)] text-[var(--color-background)] border-[var(--color-primary)]' : 'border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-primary)]'}`}>
          Tous
        </a>
        {categories.map(cat => (
          <a key={cat} href={`/cours?categorie=${cat}`}
            className={`px-4 py-2 text-xs tracking-widest uppercase border transition-colors ${categorie === cat ? 'bg-[var(--color-primary)] text-[var(--color-background)] border-[var(--color-primary)]' : 'border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-primary)]'}`}>
            {cat}
          </a>
        ))}
        {levels.map(lev => (
          <a key={lev} href={`/cours?niveau=${lev}`}
            className={`px-4 py-2 text-xs tracking-widest uppercase border transition-colors ${niveau === lev ? 'bg-[var(--color-accent)] text-[var(--color-primary-dark)] border-[var(--color-accent)]' : 'border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-accent)]'}`}>
            {lev}
          </a>
        ))}
      </div>

      {courses?.length === 0 ? (
        <p className="text-center py-20 text-[var(--color-text-muted)] font-[var(--font-playfair)]">
          Aucun cours ne correspond à votre sélection.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {courses?.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  )
}
