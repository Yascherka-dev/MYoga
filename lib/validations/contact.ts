import { z } from 'zod'

export const contactSchema = z.object({
  name: z.string().min(2, 'Nom requis'),
  email: z.string().email('Email invalide'),
  message: z.string().min(10, 'Message trop court (minimum 10 caractères)'),
})

export type ContactInput = z.infer<typeof contactSchema>
