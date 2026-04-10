import { z } from 'zod'

export const courseSchema = z.object({
  title: z.string().min(3, 'Titre requis'),
  description: z.string().min(10, 'Description requise'),
  category: z.string().min(1, 'Catégorie requise'),
  instructor: z.string().min(2, 'Instructeur requis'),
  duration_min: z.coerce.number().int().min(15).max(180),
  capacity: z.coerce.number().int().min(1).max(100),
  price: z.coerce.number().min(0),
  level: z.enum(['débutant', 'intermédiaire', 'avancé']),
  image_url: z.string().url().optional().or(z.literal('')),
  benefits: z.array(z.object({ icon: z.string(), label: z.string() })).optional().nullable(),
  before_tips: z.array(z.string()).optional().nullable(),
  during_steps: z.array(z.string()).optional().nullable(),
  after_tips: z.array(z.string()).optional().nullable(),
})

export const sessionSchema = z.object({
  course_id: z.string().uuid(),
  starts_at: z.string().min(1, 'Date de début requise'),
  ends_at: z.string().min(1, 'Date de fin requise'),
  location: z.string().min(1, 'Lieu requis'),
  spots_left: z.coerce.number().int().min(0).optional(),
})

export type CourseInput = z.infer<typeof courseSchema>
export type SessionInput = z.infer<typeof sessionSchema>
