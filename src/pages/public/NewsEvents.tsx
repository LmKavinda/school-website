import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import type { News, SchoolEvent } from '../../lib/types'

const date = (d: string) => new Date(d).toLocaleDateString('si-LK', { year: 'numeric', month: 'long', day: 'numeric' })
const today = () => new Date().toLocaleDateString('en-CA') // YYYY-MM-DD in local time

export default function NewsEvents() {
  const [news, setNews] = useState<News[]>([])
  const [events, setEvents] = useState<SchoolEvent[]>([])
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    Promise.all([
      supabase.from('news').select('*').eq('published', true).order('created_at', { ascending: false }).limit(12),
      supabase.from('events').select('*').eq('published', true).gte('event_date', today()).order('event_date').limit(12),
    ]).then(([n, e]) => {
      setNews(n.data ?? [])
      setEvents(e.data ?? [])
      setFailed(!!(n.error || e.error))
    })
  }, [])

  return (
    <main className="block">
      {failed && <p className="error">Some information could not be loaded. Please try again later.</p>}
        <section id="news">
          <h2>පුවත්</h2>
          {news.length === 0 && <p className="muted">දැනට පුවත් නැත.</p>}
          <div className="grid">{news.map((n) => (
            <article className="card" key={n.id}><small>{date(n.created_at)}</small><h3>{n.title}</h3><p>{n.body}</p></article>
          ))}</div>
        </section>
        <section id="events">
          <h2>ඉදිරි උත්සව</h2>
          {events.length === 0 && <p className="muted">ඉදිරි උත්සව නැත.</p>}
          <div className="grid">{events.map((e) => (
            <article className="card" key={e.id}>
              <small>{date(e.event_date)}{e.place && ` · ${e.place}`}</small><h3>{e.title}</h3><p>{e.description}</p>
            </article>
          ))}</div>
        </section>
    </main>
  )
}
