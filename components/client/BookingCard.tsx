import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import type { BookingWithSession } from '@/types/database'
import { cancelBooking } from '@/lib/actions/bookings'

const statusLabels: Record<string, { label: string; class: string }> = {
  pending: { label: 'En attente', class: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
  confirmed: { label: 'Confirmé', class: 'bg-[var(--color-surface)] text-[var(--color-primary)] border-[var(--color-accent)]/30' },
  cancelled: { label: 'Annulé', class: 'bg-red-50 text-red-600 border-red-200' },
}

const paymentLabels: Record<string, { label: string; class: string }> = {
  unpaid: { label: 'Non payé', class: 'bg-gray-50 text-gray-600 border-gray-200' },
  paid: { label: 'Payé', class: 'bg-green-50 text-green-700 border-green-200' },
  refunded: { label: 'Remboursé', class: 'bg-blue-50 text-blue-700 border-blue-200' },
}

interface BookingCardProps {
  booking: BookingWithSession
  showCancelButton?: boolean
}

export default function BookingCard({ booking, showCancelButton = false }: BookingCardProps) {
  const session = booking.session
  const course = session?.course
  const status = statusLabels[booking.status] ?? statusLabels.pending
  const payment = paymentLabels[booking.payment_status] ?? paymentLabels.unpaid
  const isFuture = new Date(session.starts_at) > new Date()
  const canCancel = showCancelButton && isFuture && booking.status !== 'cancelled' &&
    new Date(session.starts_at).getTime() - Date.now() > 24 * 60 * 60 * 1000

  return (
    <article className="bg-[var(--color-surface)] border border-[var(--color-border)] p-5 flex items-start justify-between gap-4">
      <div>
        <h3 className="font-[var(--font-playfair)] text-base text-[var(--color-text)]">
          {course?.title}
        </h3>
        <p className="text-xs text-[var(--color-text-muted)] mt-1">
          {format(new Date(session.starts_at), "EEEE d MMMM 'à' HH'h'mm", { locale: fr })} · {session.location}
        </p>
        <div className="flex gap-2 mt-3">
          <Badge className={`text-xs border ${status.class}`}>{status.label}</Badge>
          <Badge className={`text-xs border ${payment.class}`}>{payment.label}</Badge>
        </div>
      </div>
      {canCancel && (
        <form action={cancelBooking.bind(null, booking.id)}>
          <Button type="submit" variant="outline" size="sm"
            className="border-red-200 text-red-500 hover:bg-red-50 text-xs shrink-0">
            Annuler
          </Button>
        </form>
      )}
    </article>
  )
}
