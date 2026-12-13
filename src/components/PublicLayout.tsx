import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { school } from '../school'
import Photo from './Photo'
import '../public.css'

const MENU: { label: string; to?: string; items?: [string, string][] }[] = [
  { label: 'Home', to: '/' },
  { label: 'School Life', to: '/school-life' },
  { label: 'Administration', items: [['Administration', '/administration'], ['Academic Staff', '/academic-staff'], ['Non-Academic Staff', '/non-academic-staff']] },
  { label: 'Student', items: [['Student Life', '/student-life'], ['Achievements', '/achievements'], ['Enroll Student', '/enroll'], ['A/L Student Registration', '/al-registration']] },
  { label: 'News & Events', to: '/news-events' },
  { label: 'Contact us', to: '/contact' },
]

export default function PublicLayout() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
    ;(document.activeElement as HTMLElement | null)?.blur() // closes a dropdown after choosing from it
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="public">
      <header className="site-head">
        <Link to="/" className="brand"><Photo file="logo.png" alt="" /><span>{school.name}</span></Link>
        <button className="menu-toggle" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
        <nav className={open ? 'open' : ''}>
          {MENU.map((m) => m.to
            ? <NavLink key={m.label} to={m.to} end>{m.label}</NavLink>
            : (
              <div className="drop" key={m.label}>
                <button type="button">{m.label} ▾</button>
                <div>{m.items!.map(([label, to]) => <NavLink key={to} to={to}>{label}</NavLink>)}</div>
              </div>
            ))}
          <Link className="signin" to="/login">Sign in</Link>
        </nav>
      </header>
      <Outlet />
      <footer className="site-foot">
        <p>{school.address}</p>
        <p>
          <a href={`tel:${school.phone.replace(/\s/g, '')}`}>{school.phone}</a><br />
          <a href={`mailto:${school.email}`}>{school.email}</a>
        </p>
        <small>© {new Date().getFullYear()} {school.name}</small>
      </footer>
    </div>
  )
}
