import Stripe from 'stripe'

// MVP: Stripe désactivé — client null si clé absente
export const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2025-03-31.basil', typescript: true })
  : null
