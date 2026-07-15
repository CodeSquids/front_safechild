import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;

  // Si on essaie d'accéder à l'espace protégé (tout ce qui est sous /admin, /agent-autoritaire, ou autres pages de l'app)
  if (
    request.nextUrl.pathname.startsWith('/admin') ||
    request.nextUrl.pathname.startsWith('/agent-autoritaire') ||
    request.nextUrl.pathname === '/dashboard'
  ) {
    if (!token) {
      // Rediriger vers la page de connexion si aucun token n'est trouvé
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  // --- TEMPORAIRE : COMMENTÉ PAR ANTIGRAVITY ---
  // Pour réactiver la redirection vers l'admin quand l'utilisateur est déjà connecté, enlève les commentaires ci-dessous.
  // Si l'utilisateur est déjà connecté et essaie d'accéder à /login, on le redirige vers le dashboard
  // if (request.nextUrl.pathname.startsWith('/login') && token) {
  //   return NextResponse.redirect(new URL('/admin', request.url));
  // }
  // ---------------------------------------------

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/agent-autoritaire/:path*',
    '/dashboard',
    '/login',
  ],
};
