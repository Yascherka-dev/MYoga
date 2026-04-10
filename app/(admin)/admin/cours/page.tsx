import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { toggleCourseActive } from '@/lib/actions/courses'

export default async function AdminCoursPage() {
  const supabase = await createClient()
  const { data: coursesData } = await supabase
    .from('courses')
    .select('*')
    .order('created_at', { ascending: false })
  const courses = coursesData as import('@/types/database').Course[] | null

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-[var(--font-cormorant)] text-4xl font-light text-[var(--color-primary)]">
          Cours
        </h1>
        <Link href="/admin/cours/nouveau">
          <Button className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-[var(--color-background)] text-xs tracking-widest uppercase">
            + Nouveau cours
          </Button>
        </Link>
      </div>

      <div className="space-y-2">
        {courses?.map(course => (
          <div key={course.id}
            className="flex items-center justify-between p-4 bg-[var(--color-surface)] border border-[var(--color-border)]">
            <div>
              <p className="font-medium text-[var(--color-text)]">{course.title}</p>
              <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
                {course.category} · {course.instructor} · {course.price.toFixed(2)} €
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge className={course.is_active
                ? 'bg-green-50 text-green-700 border border-green-200'
                : 'bg-gray-50 text-gray-500 border border-gray-200'}>
                {course.is_active ? 'Actif' : 'Inactif'}
              </Badge>
              <Link href={`/admin/cours/${course.id}/sessions`}>
                <Button variant="outline" size="sm" className="text-xs">Sessions</Button>
              </Link>
              <Link href={`/admin/cours/${course.id}`}>
                <Button variant="outline" size="sm" className="text-xs">Modifier</Button>
              </Link>
              <form action={toggleCourseActive.bind(null, course.id, course.is_active)}>
                <Button type="submit" variant="ghost" size="sm"
                  className={`text-xs ${course.is_active ? 'text-red-500' : 'text-green-600'}`}>
                  {course.is_active ? 'Désactiver' : 'Activer'}
                </Button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
