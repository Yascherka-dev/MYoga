import { NextResponse } from 'next/server'

// MVP: webhook désactivé — Stripe non configuré
export async function POST() {
  return NextResponse.json({ received: true })
}
