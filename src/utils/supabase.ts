import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

// This function creates a secure server-side client connection
export async function createClient() {
  const cookieStore = await cookies()

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        // Collects browser session identifiers safely on the server backend
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // Can be ignored safely inside server-only rendering contexts
          }
        },
      },
    }
  )
}