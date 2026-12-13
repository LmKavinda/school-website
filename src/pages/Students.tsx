import { useEffect, useState, type FormEvent } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../lib/auth'
import type { Student } from '../lib/types'

const FIELDS = [
  ['adm_no', 'ඇතුළත් වීමේ අංකය'], ['name', 'නම'], ['grade', 'ශ්‍රේණිය'], ['cls', 'පන්තිය'],
  ['father_name', 'පියාගේ නම'], ['father_phone', 'දුරකථන'],
] as const

export default function Students() {
  const { profile } = useAuth()
  const [students, setStudents] = useState<Student[]>([])
  const [myClass, setMyClass] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [editing, setEditing] = useState<Partial<Student> | null>(null)
  const [error, setError] = useState('')
  const [fetching, setFetching] = useState(true)

  // No class filter here on purpose: the database returns only the rows this user may see.
  async function load() {
    const { data, error } = await supabase.from('students').select('*').order('grade').order('cls').order('name')
    if (error) setError(error.message)
    setStudents(data ?? [])
    setFetching(false)
  }

  useEffect(() => {
    if (!profile) return
    load()
    if (profile.role === 'teacher') {
      supabase.from('teachers').select('class_in_charge').eq('profile_id', profile.id).maybeSingle()
        .then(({ data }) => setMyClass(data?.class_in_charge ?? null))
    }
  }, [profile])

  if (!profile) return null // the layout handles signed-out and no-role cases

  const isAdmin = profile.role === 'admin'
  const q = search.trim().toLowerCase()
  const shown = students.filter((s) => `${s.name} ${s.adm_no}`.toLowerCase().includes(q))
  const title = isAdmin ? 'සියලු ශිෂ්‍යයන්' : profile.role === 'parent' ? 'මගේ දරුවා'
    : myClass ? `${myClass} පන්තියේ ශිෂ්‍යයන්` : 'මගේ පන්තිය'

  async function save(e: FormEvent) {
    e.preventDefault()
    const { id, ...fields } = editing!
    const res = id
      ? await supabase.from('students').update(fields).eq('id', id)
      : await supabase.from('students').insert(fields)
    if (res.error) return setError(res.error.message)
    setEditing(null)
    setError('')
    load()
  }

  async function remove(s: Student) {
    if (!confirm(`${s.name} ගේ දත්ත ස්ථිරවම මකා දමන්නද?`)) return
    const { error } = await supabase.from('students').delete().eq('id', s.id)
    if (error) setError(error.message)
    load()
  }

  return (
    <>
        <h2>{title} <span className="muted">({students.length})</span></h2>
        {error && <p className="error" role="alert">{error}</p>}
        <div className="tools">
          <input placeholder="නම හෝ අංකය සොයන්න" value={search} onChange={(e) => setSearch(e.target.value)} />
          {isAdmin && <button className="btn" onClick={() => setEditing({})}>+ නව ශිෂ්‍යයා</button>}
        </div>
        {editing && (
          <form className="card form" onSubmit={save}>
            {FIELDS.map(([key, label]) => (
              <label key={key}>{label}
                <input required={key === 'adm_no' || key === 'name'} value={editing[key] ?? ''}
                  onChange={(e) => setEditing({ ...editing, [key]: e.target.value })} />
              </label>
            ))}
            <div className="tools"><button className="btn">සුරකින්න</button><button type="button" onClick={() => setEditing(null)}>අවලංගු කරන්න</button></div>
          </form>
        )}
        <div className="card scroll">
          <table>
            <thead><tr><th>අංකය</th><th>නම</th><th>පන්තිය</th><th>පියා</th><th>දුරකථන</th>{isAdmin && <th />}</tr></thead>
            <tbody>
              {shown.map((s) => (
                <tr key={s.id}>
                  <td>{s.adm_no}</td><td>{s.name}</td><td>{s.grade}{s.cls}</td><td>{s.father_name}</td><td>{s.father_phone}</td>
                  {isAdmin && <td><button onClick={() => setEditing(s)}>Edit</button> <button onClick={() => remove(s)}>Delete</button></td>}
                </tr>
              ))}
            </tbody>
          </table>
          {!fetching && shown.length === 0 && <p className="muted">ශිෂ්‍යයන් හමු නොවීය.</p>}
        </div>
    </>
  )
}
