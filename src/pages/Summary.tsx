import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../lib/auth'

interface Data {
  students: number; teachers: number; attendance: number; score: number
  disciplineCount: number; achievementCount: number
  discipline: { id: string; name: string; note: string | null; type: string; date: string }[]
  achievements: { id: string; name: string; note: string; date: string }[]
  lowAttendance: { id: string; name: string; class: string; present: number; absent: number; pct: number }[]
}

export default function Summary() {
  const { profile } = useAuth()
  const [data, setData] = useState<Data | null>(null)
  const [error, setError] = useState('')
  const parent = profile?.role === 'parent'

  useEffect(() => {
    if (parent) return
    supabase.rpc('dashboard_summary').then(({ data, error }) => {
      if (error) setError(error.message)
      else setData(data as Data)
    })
  }, [parent])

  if (parent) return <Navigate to="/app/students" replace />
  if (error) return <p className="error" role="alert">{error}</p>
  if (!data) return <p>Loading…</p>

  const stats = [
    { icon: '🎓', value: data.students, label: 'සම්පූර්ණ ශිෂ්‍යයන්' },
    // a teacher can only read their own teacher record, so the count is for the admin
    ...(profile?.role === 'admin' ? [{ icon: '👩‍🏫', value: data.teachers, label: 'ගුරුවරුන්' }] : []),
    { icon: '📋', value: `${data.attendance}%`, label: 'සාමාන්‍ය පැමිණීම' },
    { icon: '📝', value: data.score, label: 'සාමාන්‍ය ලකුණු' },
    { icon: '⚠️', value: data.disciplineCount, label: 'විනය ගැටලු', tone: 'danger' },
    { icon: '🏆', value: data.achievementCount, label: 'ජයග්‍රහණ', tone: 'success' },
  ]

  return (
    <>
      <div className="stats">
        {stats.map((s) => (
          <div className="card stat" key={s.label}>
            <span>{s.icon}</span><b className={s.tone}>{s.value}</b><small>{s.label}</small>
          </div>
        ))}
      </div>
      <div className="two">
        <section className="card">
          <h3>⚠️ මෑත විනය ගැටලු</h3>
          {data.discipline.length === 0 && <p className="muted">ගැටලු නොමැත</p>}
          {data.discipline.map((d) => (
            <div className="row" key={d.id}>
              <div><b>{d.name}</b><small>{d.note}</small></div>
              <div className="end">
                <span className={d.type === 'serious' ? 'badge danger' : 'badge warn'}>{d.type === 'serious' ? '🔴 බරපතල' : '🟡 අනතුරු'}</span>
                <small>{d.date}</small>
              </div>
            </div>
          ))}
        </section>
        <section className="card">
          <h3>🏆 ජයග්‍රහණ</h3>
          {data.achievements.length === 0 && <p className="muted">ජයග්‍රහණ නොමැත</p>}
          {data.achievements.map((a) => (
            <div className="ach" key={a.id}>
              <span>🏆</span><div><b>{a.name}</b><small>{a.note}</small><small>{a.date}</small></div>
            </div>
          ))}
        </section>
      </div>
      {data.lowAttendance.length > 0 && (
        <section className="card">
          <h3 className="danger">⚠️ අඩු පැමිණීම (&lt;75%)</h3>
          <div className="scroll">
            <table>
              <thead><tr><th>නම</th><th>ශ්‍රේණිය</th><th>පැමිණ</th><th>නොපැමිණ</th><th>%</th></tr></thead>
              <tbody>{data.lowAttendance.map((s) => (
                <tr key={s.id}>
                  <td><b>{s.name}</b></td><td>{s.class}</td><td>{s.present}</td><td className="danger">{s.absent}</td>
                  <td><span className="badge danger">{s.pct}%</span></td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        </section>
      )}
    </>
  )
}
