import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
if (!url || !key) throw new Error('Copy .env.example to .env.local and fill in your Supabase values.')

export const supabase = createClient(url, key)

export const galleryUrl = (path: string) => supabase.storage.from('gallery').getPublicUrl(path).data.publicUrl
