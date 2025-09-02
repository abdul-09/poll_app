import { createMiddlewareClient } from '@supabase/ssr'
import { NextResponse } from 'next/server'

export async function middleware(request: Request) {
  const res = NextResponse.next()
  const supabase = createMiddlewareClient({
    cookies: {
      getAll: () => request.headers.get('cookie')?.split('; ') || [],
      set: (name, value, options) => res.cookies.set({ name, value, ...options }),
      remove: (name, options) => res.cookies.delete({ name, ...options })
    }
  })
  
  await supabase.auth.getSession()
  return res
}