import { createClient } from '@/lib/supabase/server'
import { Badge } from '@/components/ui/badge'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

export default async function AdminPaiementsPage() {
  const supabase = await createClient()
  const { data: bookings } = await supabase
    .from('bookings')
    .select('*, user:profiles(full_name), session:sessions(starts_at, course:courses(title, price))')
    .in('payment_status', ['paid', 'refunded'])
    .order('created_at', { ascending: false })
    .limit(50)

  const total = (bookings ?? []).filter((b: any) => b.payment_status === 'paid')
    .reduce((sum: number, b: any) => sum + (b.session?.course?.price ?? 0), 0)

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-[var(--font-cormorant)] text-4xl font-light text-[var(--color-primary)]">Paiements</h1>
        <p className="text-sm text-[var(--color-text-muted)]">Total : <span className="text-[var(--color-primary)] font-medium">{total.toFixed(2)} €</span></p>
      </div>
      <div className="space-y-2">
        {bookings?.map((b: any) => (
          <div key={b.id} className="flex items-center justify-between p-4 bg-[var(--color-surface)] border border-[var(--color-border)]">
            <div>
              <p className="text-sm text-[var(--color-text)]">{b.user.full_name}</p>
              <p className="text-xs text-[var(--color-text-muted)]">{b.session.course.title} · {format(new Date(b.session.starts_at), "d MMM yyyy", { locale: fr })}</p>
            </div>
            <div className="flex items-center gap-3">
              <p className="text-sm font-medium text-[var(--color-primary)]">{b.session.course.price.toFixed(2)} €</p>
              <Badge className={b.payment_status === 'paid' ? 'bg-green-50 text-green-700 border border-green-200 text-xs' : 'bg-blue-50 text-blue-700 border border-blue-200 text-xs'}>
                {b.payment_status === 'paid' ? 'Payé' : 'Remboursé'}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
