import { describe, it, expect } from 'vitest'
import { contactSchema } from '@/lib/validations/contact'
import { courseSchema } from '@/lib/validations/course'

describe('contactSchema', () => {
  it('accepte un message valide', () => {
    const result = contactSchema.safeParse({
      name: 'Jean Dupont',
      email: 'jean@example.com',
      message: 'Bonjour, je voudrais des informations sur vos cours.',
    })
    expect(result.success).toBe(true)
  })

  it('rejette un message trop court', () => {
    const result = contactSchema.safeParse({
      name: 'Jean',
      email: 'jean@example.com',
      message: 'Bonjour',
    })
    expect(result.success).toBe(false)
  })
})

describe('courseSchema', () => {
  it('accepte un cours valide', () => {
    const result = courseSchema.safeParse({
      title: 'Hatha Yoga',
      description: 'Un cours de yoga pour débutants.',
      category: 'Hatha',
      instructor: 'Sophie Martin',
      duration_min: 60,
      capacity: 12,
      price: 25,
      level: 'débutant',
    })
    expect(result.success).toBe(true)
  })

  it('rejette un niveau invalide', () => {
    const result = courseSchema.safeParse({
      title: 'Hatha Yoga',
      description: 'Un cours de yoga pour débutants.',
      category: 'Hatha',
      instructor: 'Sophie Martin',
      duration_min: 60,
      capacity: 12,
      price: 25,
      level: 'expert',
    })
    expect(result.success).toBe(false)
  })
})
