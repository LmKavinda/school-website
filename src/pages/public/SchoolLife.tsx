import { useEffect, useState } from 'react'
import { galleryUrl, supabase } from '../../lib/supabase'
import type { Photo } from '../../lib/types'

export default function SchoolLife() {
  const [photos, setPhotos] = useState<Photo[]>([])
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    Promise.all([
      supabase.from('gallery').select('*').order('created_at', { ascending: false }).limit(24),
    ]).then(([p]) => {
      setPhotos(p.data ?? [])
      setFailed(!!(p.error))
    })
  }, [])

  return (
    <main className="block">
      {failed && <p className="error">Some information could not be loaded. Please try again later.</p>}
        <section id="gallery">
          <h2>ඡායාරූප</h2>
          {photos.length === 0 && <p className="muted">ඡායාරූප තවම එක් කර නැත.</p>}
          <div className="grid">{photos.map((p) => (
            <figure key={p.id}><img src={galleryUrl(p.path)} alt={p.caption ?? ''} loading="lazy" /><figcaption>{p.caption}</figcaption></figure>
          ))}</div>
        </section>
    </main>
  )
}
