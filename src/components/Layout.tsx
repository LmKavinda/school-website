import { NavLink, Navigate, Outlet, useLocation } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../lib/auth'
import { school } from '../school'

const ROLE = { admin: 'Administrator', teacher: 'ගුරු', parent: 'දෙමාපිය' }
const SOON = ['📋 පැමිණීම', '📝 ලකුණු', '⚠️ විනය', '🏆 ජයග්‍රහණ']

export default function Layout() {
  const { loading, signedIn, profile } = useAuth()
  const { pathname } = useLocation()

  if (loading) return <p className="center">Loading…</p>
  if (!signedIn) return <Navigate to="/login" replace />

  const signOut = () => supabase.auth.signOut()
  if (!profile) return (
    <div className="center"><p>මෙම ගිණුමට භූමිකාවක් පවරා නැත. Admin අමතන්න.</p><button className="btn" onClick={signOut}>ලොගවුට්</button></div>
  )

  const parent = profile.role === 'parent'
  const title = pathname === '/app' ? '📊 Dashboard' : parent ? '👶 මගේ දරුවා' : '🎓 ශිෂ්‍යයන්'
  return (
    <div className="shell">
      <aside className="side">
        <div className="side-head">
          <strong>🏫 {school.name}</strong>
          <small>School Management System</small>
          <span className="role">{ROLE[profile.role]}</span>
          <small>👤 {profile.full_name}</small>
        </div>
        <nav>
          {!parent && <NavLink to="/app" end>📊 Dashboard</NavLink>}
          <NavLink to="/app/students">{parent ? '👶 මගේ දරුවා' : '🎓 ශිෂ්‍යයන්'}</NavLink>
          {!parent && SOON.map((label) => <span key={label} title="තවම සකස් කර නැත">{label}<em>soon</em></span>)}
        </nav>
        <button className="logout" onClick={signOut}>🚪 ලොගවුට්</button>
      </aside>
      <div className="main">
        <header className="top">
          <div>
            <h1>{title}</h1>
            <small>{new Date().toLocaleDateString('si-LK', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })}</small>
          </div>
          <span>{profile.full_name}</span>
        </header>
        <main className="content"><Outlet /></main>
      </div>
    </div>
  )
}
