import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { supabase } from './supabase'
import type { Profile } from './types'

interface Auth { loading: boolean; signedIn: boolean; profile: Profile | null }
const Ctx = createContext<Auth>({ loading: true, signedIn: false, profile: null })
export const useAuth = () => useContext(Ctx)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [userId, setUserId] = useState<string | null | undefined>(undefined)
  const [loaded, setLoaded] = useState<{ id: string; profile: Profile | null } | null>(null)

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setUserId(session?.user.id ?? null))
    return () => data.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!userId) return
    supabase.from('profiles').select('*').eq('id', userId).maybeSingle()
      .then(({ data }) => setLoaded({ id: userId, profile: data }))
  }, [userId])

  const current = userId && loaded?.id === userId ? loaded : null
  const loading = userId === undefined || (!!userId && !current)
  return <Ctx.Provider value={{ loading, signedIn: !!userId, profile: current?.profile ?? null }}>{children}</Ctx.Provider>
}
