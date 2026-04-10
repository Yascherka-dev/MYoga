import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

// MVP: paiement simulé — réservation directement confirmée sans Stripe
export async function GET(request: NextRequest) {
  const sessionId = request.nextUrl.searchParams.get('session_id')
  if (!sessionId) return NextResponse.redirect(new URL('/cours', request.url))

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.redirect(new URL('/connexion', request.url))

  const { data: yogaSession } = await supabase
    .from('sessions')
    .select('*, course:courses(*)')
    .eq('id', sessionId)
    .single()

  if (!yogaSession || yogaSession.spots_left <= 0) {
    return NextResponse.redirect(new URL('/cours', request.url))
  }

  const { data: existingBooking } = await supabase
    .from('bookings')
    .select('id')
    .eq('session_id', sessionId)
    .eq('user_id', user.id)
    .neq('status', 'cancelled')
    .single()

  if (existingBooking) {
    return NextResponse.redirect(new URL('/reservations', request.url))
  }

  const { data: booking } = await supabase
    .from('bookings')
    .insert({ session_id: sessionId, user_id: user.id, status: 'confirmed', payment_status: 'paid' })
    .select()
    .single()

  if (!booking) return NextResponse.redirect(new URL('/cours', request.url))

  return NextResponse.redirect(new URL('/reservations?success=1', request.url))
}
