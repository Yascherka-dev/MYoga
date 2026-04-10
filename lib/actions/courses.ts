'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { courseSchema, type CourseInput } from '@/lib/validations/course'

async function requireAdmin() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Non authentifié')
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (profile?.role !== 'admin') throw new Error('Accès refusé')
  return supabase
}

export async function createCourse(input: CourseInput): Promise<{ error?: string }> {
  const parsed = courseSchema.safeParse(input)
  if (!parsed.success) return { error: parsed.error.issues[0].message }

  const supabase = await requireAdmin()
  const { error } = await supabase.from('courses').insert(parsed.data)
  if (error) return { error: error.message }

  revalidatePath('/admin/cours')
  revalidatePath('/cours')
  redirect('/admin/cours')
}

export async function updateCourse(id: string, input: CourseInput): Promise<{ error?: string }> {
  const parsed = courseSchema.safeParse(input)
  if (!parsed.success) return { error: parsed.error.issues[0].message }

  const supabase = await requireAdmin()
  const { error } = await supabase.from('courses').update(parsed.data).eq('id', id)
  if (error) return { error: error.message }

  revalidatePath('/admin/cours')
  revalidatePath('/cours')
  redirect('/admin/cours')
}

export async function toggleCourseActive(id: string, isActive: boolean): Promise<void> {
  const supabase = await requireAdmin()
  await supabase.from('courses').update({ is_active: !isActive }).eq('id', id)
  revalidatePath('/admin/cours')
  revalidatePath('/cours')
}
