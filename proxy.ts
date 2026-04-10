import { NextResponse, type NextRequest } from 'next/server'
import { updateSession } from '@/lib/supabase/middleware'

export async function proxy(request: NextRequest) {
  const { supabaseResponse, user, supabase } = await updateSession(request)
  const pathname = request.nextUrl.pathname

  // Routes publiques → laisser passer
  const isPublicRoute = ['/', '/cours', '/a-propos', '/contact'].some(
    route => pathname === route || pathname.startsWith('/cours/')
  )
  const isAuthRoute = pathname.startsWith('/connexion') || pathname.startsWith('/inscription')
  const isClientRoute = pathname.startsWith('/dashboard') || pathname.startsWith('/reservations') ||
    pathname.startsWith('/profil') || pathname.startsWith('/paiements')
  const isAdminRoute = pathname.startsWith('/admin')

  // Redirect vers login si pas connecté sur routes protégées
  if ((isClientRoute || isAdminRoute) && !user) {
    const url = request.nextUrl.clone()
    url.pathname = '/connexion'
    url.searchParams.set('redirect', pathname)
    return NextResponse.redirect(url)
  }

  // Vérifier le rôle admin pour les routes admin
  if (isAdminRoute && user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    if (profile?.role !== 'admin') {
      return NextResponse.redirect(new URL('/dashboard', request.url))
    }
  }

  // Redirect vers dashboard si déjà connecté sur routes auth
  if (isAuthRoute && user) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
