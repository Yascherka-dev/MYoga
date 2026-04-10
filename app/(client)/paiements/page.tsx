import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Badge } from '@/components/ui/badge'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

export default async function PaiementsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/connexion')

  const { data: bookings } = await supabase
    .from('bookings')
    .select('*, session:sessions(starts_at, course:courses(title, price))')
    .eq('user_id', user.id)
    .eq('payment_status', 'paid')
    .order('created_at', { ascending: false })

  return (
    <div>
      <h1 className="font-[var(--font-cormorant)] text-4xl font-light text-[var(--color-primary)] mb-8">Mes paiements</h1>
      {!bookings?.length ? (
        <p className="text-[var(--color-text-muted)]">Aucun paiement effectué.</p>
      ) : (
        <div className="space-y-2">
          {bookings.map((b: any) => (
            <div key={b.id} className="flex items-center justify-between p-4 bg-[var(--color-surface)] border border-[var(--color-border)]">
              <div>
                <p className="text-sm text-[var(--color-text)]">{b.session.course.title}</p>
                <p className="text-xs text-[var(--color-text-muted)]">{format(new Date(b.session.starts_at), "d MMM yyyy", { locale: fr })}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-[var(--color-primary)]">{b.session.course.price.toFixed(2)} €</p>
                <Badge className="text-xs bg-green-50 text-green-700 border border-green-200 mt-1">Payé</Badge>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
