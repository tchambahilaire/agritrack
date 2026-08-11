import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token
    const path = req.nextUrl.pathname

    // Routes publiques
    const publicPaths = ['/', '/login', '/register', '/api/auth']
    if (publicPaths.some(p => path.startsWith(p))) {
      return NextResponse.next()
    }

    // Rediriger vers login si non authentifié
    if (!token && !path.startsWith('/api')) {
      return NextResponse.redirect(new URL('/login', req.url))
    }

    // Protection des routes admin
    if (path.startsWith('/admin') && token?.role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/dashboard', req.url))
    }

    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: ({ token }) => {
        // On autorise l'accès aux routes publiques
        return true
      }
    },
  }
)

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/products/:path*',
    '/orders/:path*',
    '/farmers/:path*',
    '/profile/:path*',
    '/admin/:path*',
    '/farmer/:path*',
    '/api/products/:path*',
    '/api/orders/:path*',
    '/api/farmers/:path*',
  ]
}
