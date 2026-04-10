import { createClient } from '@/lib/supabase/server'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import { adminConfirmBooking, adminCancelBooking, adminMarkPaid } from '@/lib/actions/bookings'

export default async function AdminInscriptionsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>
}) {
  const { status } = await searchParams
  const supabase = await createClient()

  let query = supabase
    .from('bookings')
    .select('*, user:profiles(full_name), session:sessions(starts_at, location, course:courses(title))')
    .order('created_at', { ascending: false })
    .limit(50)

  if (status) query = query.eq('status', status)

  const { data: bookings } = await query

  const statusColors: Record<string, string> = {
    pending: 'bg-yellow-50 text-yellow-700 border-yellow-200',
    confirmed: 'bg-green-50 text-green-700 border-green-200',
    cancelled: 'bg-red-50 text-red-600 border-red-200',
  }

  return (
    <div>
      <h1 className="font-[var(--font-cormorant)] text-4xl font-light text-[var(--color-primary)] mb-6">
        Inscriptions
      </h1>

      <div className="flex gap-2 mb-6">
        {[undefined, 'pending', 'confirmed', 'cancelled'].map(s => (
          <a key={s ?? 'all'} href={s ? `/admin/inscriptions?status=${s}` : '/admin/inscriptions'}
            className={`px-3 py-1.5 text-xs tracking-widest uppercase border transition-colors ${status === s || (!status && !s) ? 'bg-[var(--color-primary)] text-[var(--color-background)] border-[var(--color-primary)]' : 'border-[var(--color-border)] text-[var(--color-text-muted)]'}`}>
            {s ?? 'Toutes'}
          </a>
        ))}
      </div>

      <div className="space-y-2">
        {bookings?.map((booking: any) => (
          <div key={booking.id}
            className="flex items-center justify-between p-4 bg-[var(--color-surface)] border border-[var(--color-border)]">
            <div>
              <p className="text-sm font-medium text-[var(--color-text)]">
                {booking.user.full_name}
              </p>
              <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
                {booking.session.course.title} ·{' '}
                {format(new Date(booking.session.starts_at), "d MMM 'à' HH:mm", { locale: fr })}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge className={`text-xs border ${statusColors[booking.status]}`}>
                {booking.status}
              </Badge>
              {booking.status === 'pending' && (
                <>
                  <form action={adminConfirmBooking.bind(null, booking.id)}>
                    <Button type="submit" size="sm" className="bg-green-600 hover:bg-green-700 text-white text-xs">
                      Confirmer
                    </Button>
                  </form>
                  <form action={adminMarkPaid.bind(null, booking.id)}>
                    <Button type="submit" size="sm" variant="outline"
                      className="border-[var(--color-accent)] text-[var(--color-accent)] text-xs">
                      Marquer payé
                    </Button>
                  </form>
                </>
              )}
              {booking.status !== 'cancelled' && (
                <form action={adminCancelBooking.bind(null, booking.id)}>
                  <Button type="submit" variant="ghost" size="sm" className="text-red-500 text-xs">
                    Annuler
                  </Button>
                </form>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
