'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { sessionSchema } from '@/lib/validations/course'

async function requireAdmin() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Non authentifié')
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()
  if (profile?.role !== 'admin') throw new Error('Accès refusé')
  return supabase
}

export async function createSession(formData: FormData): Promise<void> {
  const input = {
    course_id: formData.get('course_id') as string,
    starts_at: formData.get('starts_at') as string,
    ends_at: formData.get('ends_at') as string,
    location: formData.get('location') as string,
  }

  const parsed = sessionSchema.safeParse(input)
  if (!parsed.success) throw new Error(parsed.error.issues[0].message)

  const supabase = await requireAdmin()
  const { error } = await supabase.from('sessions').insert(parsed.data)
  if (error) throw new Error(error.message)

  revalidatePath(`/admin/cours/${parsed.data.course_id}/sessions`)
  revalidatePath(`/cours/${parsed.data.course_id}`)
  redirect(`/admin/cours/${parsed.data.course_id}/sessions`)
}

export async function deleteSession(sessionId: string, courseId: string): Promise<void> {
  const supabase = await requireAdmin()
  await supabase.from('sessions').delete().eq('id', sessionId)
  revalidatePath(`/admin/cours/${courseId}/sessions`)
}
