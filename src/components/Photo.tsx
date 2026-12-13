import { useState } from 'react'

// Shows an image from public/images, and nothing at all if the file has not been added yet.
export default function Photo({ file, alt, className }: { file: string; alt: string; className?: string }) {
  const [missing, setMissing] = useState(false)
  if (missing) return null
  return <img className={className} src={`/images/${file}`} alt={alt} onError={() => setMissing(true)} />
}
