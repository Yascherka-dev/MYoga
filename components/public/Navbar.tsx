import { createClient } from '@/lib/supabase/server'
import { logout } from '@/lib/actions/auth'
import NavbarClient from './NavbarClient'

export default async function Navbar() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  let userProps: { role: string | null; fullName: string | null } | null = null
  if (user) {
    const { data } = await supabase
      .from('profiles')
      .select('role, full_name')
      .eq('id', user.id)
      .single()
    userProps = { role: data?.role ?? null, fullName: data?.full_name ?? null }
  }

  return (
    <NavbarClient
      studioName={process.env.NEXT_PUBLIC_STUDIO_NAME ?? 'Studio'}
      user={userProps}
      onLogout={logout}
    />
  )
}
