import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import BookingCard from '@/components/client/BookingCard'
import CourseCard from '@/components/public/CourseCard'
import { Button } from '@/components/ui/button'
import type { BookingWithSession } from '@/types/database'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/connexion')

  const { data: bookings } = await supabase
    .from('bookings')
    .select('*, session:sessions(*, course:courses(*))')
    .eq('user_id', user.id)
    .neq('status', 'cancelled')
    .order('created_at', { ascending: false })
    .limit(3)

  const { data: coursesRaw } = await supabase
    .from('courses')
    .select('*')
    .eq('is_active', true)
    .limit(3)
  const courses = coursesRaw as import('@/types/database').Course[] | null

  return (
    <div className="space-y-12">
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-[var(--font-cormorant)] text-3xl font-light text-[var(--color-primary)]">
            Prochains cours
          </h2>
          <Link href="/reservations">
            <Button variant="outline" size="sm"
              className="border-[var(--color-border)] text-[var(--color-text-muted)] text-xs tracking-widest uppercase">
              Voir tout
            </Button>
          </Link>
        </div>

        {!bookings?.length ? (
          <div className="text-center py-12 border border-dashed border-[var(--color-border)]">
            <p className="text-[var(--color-text-muted)] mb-4">Vous n&apos;avez pas de cours à venir.</p>
            <Link href="/cours">
              <Button className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-[var(--color-background)] text-xs tracking-widest uppercase">
                Découvrir les cours
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {(bookings as unknown as BookingWithSession[]).map(booking => (
              <BookingCard key={booking.id} booking={booking} showCancelButton />
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="font-[var(--font-cormorant)] text-3xl font-light text-[var(--color-primary)] mb-6">
          Explorer nos cours
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {courses?.map(course => <CourseCard key={course.id} course={course} />)}
        </div>
      </section>
    </div>
  )
}
