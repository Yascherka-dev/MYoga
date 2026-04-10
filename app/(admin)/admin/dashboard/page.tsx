import { createClient } from '@/lib/supabase/server'
import StatsCard from '@/components/admin/StatsCard'
import { format, startOfMonth, endOfMonth } from 'date-fns'
import { fr } from 'date-fns/locale'

export default async function AdminDashboardPage() {
  const supabase = await createClient()
  const now = new Date()
  const monthStart = startOfMonth(now).toISOString()
  const monthEnd = endOfMonth(now).toISOString()
  const today = format(now, 'yyyy-MM-dd')

  const [
    { count: totalClients },
    { data: monthBookingsRaw },
    { data: todaySessionsRaw },
    { data: recentBookingsRaw },
  ] = await Promise.all([
    supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'client'),
    supabase.from('bookings').select('id, payment_status, session:sessions(course:courses(price))').gte('created_at', monthStart).lte('created_at', monthEnd).neq('status', 'cancelled'),
    supabase.from('sessions').select('*, course:courses(title)').gte('starts_at', `${today}T00:00:00`).lte('starts_at', `${today}T23:59:59`),
    supabase.from('bookings').select('*, user:profiles(full_name), session:sessions(starts_at, course:courses(title))').order('created_at', { ascending: false }).limit(5),
  ])
  const monthBookings = monthBookingsRaw as any[] | null
  const todaySessions = todaySessionsRaw as any[] | null
  const recentBookings = recentBookingsRaw as any[] | null

  const monthRevenue = (monthBookings ?? [])
    .filter(b => b.payment_status === 'paid')
    .reduce((sum, b) => {
      const price = (b.session as unknown as { course: { price: number } })?.course?.price ?? 0
      return sum + price
    }, 0)

  return (
    <div>
      <h1 className="font-[var(--font-cormorant)] text-4xl font-light text-[var(--color-primary)] mb-8">
        Tableau de bord
      </h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <StatsCard label="Clients actifs" value={totalClients ?? 0} />
        <StatsCard label="Inscriptions ce mois" value={monthBookings?.length ?? 0} />
        <StatsCard label="Revenus ce mois" value={`${monthRevenue.toFixed(0)} €`} accent />
        <StatsCard label="Sessions aujourd'hui" value={todaySessions?.length ?? 0} />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <section>
          <h2 className="font-[var(--font-playfair)] text-xl text-[var(--color-text)] mb-4">
            Sessions d&apos;aujourd&apos;hui
          </h2>
          {!todaySessions?.length ? (
            <p className="text-[var(--color-text-muted)] text-sm">Aucune session aujourd&apos;hui.</p>
          ) : (
            <ul className="space-y-2">
              {todaySessions.map((s: any) => (
                <li key={s.id} className="flex justify-between items-center p-3 rounded-xl border bg-white text-sm"
                  style={{ borderColor: 'var(--color-border)' }}>
                  <span className="text-[var(--color-text)]">{(s.course as { title: string }).title}</span>
                  <span className="text-[var(--color-text-muted)]">{format(new Date(s.starts_at), 'HH:mm', { locale: fr })}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section>
          <h2 className="font-[var(--font-playfair)] text-xl text-[var(--color-text)] mb-4">
            Dernières inscriptions
          </h2>
          {!recentBookings?.length ? (
            <p className="text-[var(--color-text-muted)] text-sm">Aucune inscription récente.</p>
          ) : (
            <ul className="space-y-2">
              {recentBookings.map((b: any) => (
                <li key={b.id} className="flex justify-between items-center p-3 rounded-xl border bg-white text-sm"
                  style={{ borderColor: 'var(--color-border)' }}>
                  <span className="text-[var(--color-text)]">{(b.user as { full_name: string }).full_name}</span>
                  <span className="text-xs text-[var(--color-text-muted)]">
                    {(b.session as { course: { title: string } }).course.title}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}
