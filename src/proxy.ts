import { NextRequest } from 'next/server';
import createIntlMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { updateSession } from './lib/supabase/updateSession';

export const config = {
  matcher: '/((?!api|trpc|_next|_vercel|auth/callback|.*\\..*).*)',
};

const handleI18nRouting = createIntlMiddleware(routing);

export default async function proxy(request: NextRequest) {
  const { response: sessionResponse } = await updateSession(request);
  const intlResponse = handleI18nRouting(request);

  for (const cookie of sessionResponse.cookies.getAll()) {
    intlResponse.cookies.set(cookie);
  }

  return intlResponse;
}
