import { createServerClient } from '@supabase/ssr';
import { type NextRequest, NextResponse } from 'next/server';

// Supabase client for middleware, can read and write cookies via NextRequest/NextResponse.
// Used to refresh the session by reading existing cookies and updating them if needed.

export async function updateSession(request: NextRequest) {
  const response = NextResponse.next();

  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  const { data, error } = await supabase.auth.getUser();

  let session = null;
  if (!error && data.user) {
    const sessionResult = await supabase.auth.getSession();
    session = sessionResult.data.session;
  }

  return { response, session };
}
