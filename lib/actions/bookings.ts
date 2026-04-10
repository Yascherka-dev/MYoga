'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

export async function cancelBooking(bookingId: string): Promise<void> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Non authentifié')

  const { data: booking } = await supabase
    .from('bookings')
    .select('*, session:sessions(starts_at)')
    .eq('id', bookingId)
    .eq('user_id', user.id)
    .single()

  if (!booking) throw new Error('Réservation introuvable')

  const sessionDate = new Date((booking.session as { starts_at: string }).starts_at)
  if (sessionDate.getTime() - Date.now() < 24 * 60 * 60 * 1000) {
    throw new Error('Annulation impossible moins de 24h avant la session')
  }

  await supabase
    .from('bookings')
    .update({ status: 'cancelled' })
    .eq('id', bookingId)
    .eq('user_id', user.id)

  revalidatePath('/reservations')
}

export async function adminConfirmBooking(bookingId: string): Promise<void> {
  const supabase = await createClient()
  await supabase.from('bookings').update({ status: 'confirmed' }).eq('id', bookingId)
  revalidatePath('/admin/inscriptions')
}

export async function adminCancelBooking(bookingId: string): Promise<void> {
  const supabase = await createClient()
  await supabase.from('bookings').update({ status: 'cancelled' }).eq('id', bookingId)
  revalidatePath('/admin/inscriptions')
}

export async function adminMarkPaid(bookingId: string): Promise<void> {
  const supabase = await createClient()
  await supabase.from('bookings')
    .update({ payment_status: 'paid', status: 'confirmed' })
    .eq('id', bookingId)
  revalidatePath('/admin/inscriptions')
}
