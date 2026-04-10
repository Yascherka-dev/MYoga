import { z } from 'zod'

export const bookingSchema = z.object({
  session_id: z.string().uuid('Session invalide'),
})

export type BookingInput = z.infer<typeof bookingSchema>
