import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import BookingCard from '@/components/client/BookingCard'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { BookingWithSession } from '@/types/database'

export default async function ReservationsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/connexion')

  const { data: allBookings } = await supabase
    .from('bookings')
    .select('*, session:sessions(*, course:courses(*))')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  const bookings = (allBookings ?? []) as unknown as BookingWithSession[]
  const now = new Date()

  const upcoming = bookings.filter(b => b.status !== 'cancelled' && new Date(b.session.starts_at) > now)
  const past = bookings.filter(b => b.status !== 'cancelled' && new Date(b.session.starts_at) <= now)
  const cancelled = bookings.filter(b => b.status === 'cancelled')

  return (
    <div>
      <h1 className="font-[var(--font-cormorant)] text-4xl font-light text-[var(--color-primary)] mb-8">
        Mes réservations
      </h1>

      <Tabs defaultValue="upcoming">
        <TabsList className="bg-[var(--color-surface)] border border-[var(--color-border)] mb-6">
          <TabsTrigger value="upcoming" className="text-xs tracking-widest uppercase">
            À venir ({upcoming.length})
          </TabsTrigger>
          <TabsTrigger value="past" className="text-xs tracking-widest uppercase">
            Passées ({past.length})
          </TabsTrigger>
          <TabsTrigger value="cancelled" className="text-xs tracking-widest uppercase">
            Annulées ({cancelled.length})
          </TabsTrigger>
        </TabsList>

        {[
          { value: 'upcoming', items: upcoming, canCancel: true },
          { value: 'past', items: past, canCancel: false },
          { value: 'cancelled', items: cancelled, canCancel: false },
        ].map(tab => (
          <TabsContent key={tab.value} value={tab.value}>
            {tab.items.length === 0 ? (
              <p className="text-center py-10 text-[var(--color-text-muted)]">Aucune réservation.</p>
            ) : (
              <div className="space-y-3">
                {tab.items.map(booking => (
                  <BookingCard key={booking.id} booking={booking} showCancelButton={tab.canCancel} />
                ))}
              </div>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
