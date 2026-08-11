import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { getToken } from "next-auth/jwt"

export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request })
  const path = request.nextUrl.pathname

  // Routes publiques
  const publicPaths = ['/', '/products', '/about', '/faq', '/contact', '/terms']
  const isPublicPath = publicPaths.some(p => path === p || path.startsWith('/products/'))
  const isAuthPath = path.startsWith('/login') || path.startsWith('/register')
  const isApiPath = path.startsWith('/api')

  // Rediriger vers login si non authentifié
  if (!token && !isPublicPath && !isAuthPath && !isApiPath) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // Rediriger vers dashboard si déjà connecté
  if (token && isAuthPath) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/profile/:path*',
    '/products/:path*',
    '/api/:path*',
    '/admin/:path*',
    '/cart/:path*',
    '/orders/:path*',
    '/messages/:path*',
    '/scan/:path*',
    '/marketplace/:path*',
  ]
}
