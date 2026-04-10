import { describe, it, expect } from 'vitest'
import { loginSchema, signupSchema } from '@/lib/validations/auth'

describe('loginSchema', () => {
  it('accepte un email et mot de passe valides', () => {
    const result = loginSchema.safeParse({ email: 'test@test.com', password: 'password123' })
    expect(result.success).toBe(true)
  })

  it('rejette un email invalide', () => {
    const result = loginSchema.safeParse({ email: 'invalid', password: 'password123' })
    expect(result.success).toBe(false)
    expect(result.error?.issues[0].path).toContain('email')
  })

  it('rejette un mot de passe trop court', () => {
    const result = loginSchema.safeParse({ email: 'test@test.com', password: '123' })
    expect(result.success).toBe(false)
    expect(result.error?.issues[0].path).toContain('password')
  })
})

describe('signupSchema', () => {
  it('accepte des données valides', () => {
    const result = signupSchema.safeParse({
      full_name: 'Marie Dupont',
      email: 'marie@test.com',
      password: 'securepass123',
      confirm_password: 'securepass123'
    })
    expect(result.success).toBe(true)
  })

  it('rejette si les mots de passe ne correspondent pas', () => {
    const result = signupSchema.safeParse({
      full_name: 'Marie Dupont',
      email: 'marie@test.com',
      password: 'securepass123',
      confirm_password: 'different'
    })
    expect(result.success).toBe(false)
    expect(result.error?.issues[0].message).toContain('correspondent')
  })
})
