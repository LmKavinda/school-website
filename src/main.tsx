import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './lib/auth'
import PublicLayout from './components/PublicLayout'
import Home from './pages/public/Home'
import SchoolLife from './pages/public/SchoolLife'
import NewsEvents from './pages/public/NewsEvents'
import Contact from './pages/public/Contact'
import ComingSoon from './pages/public/ComingSoon'
import Login from './pages/Login'
import Layout from './components/Layout'
import Summary from './pages/Summary'
import Students from './pages/Students'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/school-life" element={<SchoolLife />} />
            <Route path="/news-events" element={<NewsEvents />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/administration" element={<ComingSoon title="Administration" />} />
            <Route path="/academic-staff" element={<ComingSoon title="Academic Staff" />} />
            <Route path="/non-academic-staff" element={<ComingSoon title="Non-Academic Staff" />} />
            <Route path="/student-life" element={<ComingSoon title="Student Life" />} />
            <Route path="/achievements" element={<ComingSoon title="Achievements" />} />
            <Route path="/enroll" element={<ComingSoon title="Enroll Student" />} />
            <Route path="/al-registration" element={<ComingSoon title="A/L Student Registration" />} />
          </Route>
          <Route path="/login" element={<Login />} />
          <Route path="/app" element={<Layout />}>
            <Route index element={<Summary />} />
            <Route path="students" element={<Students />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </StrictMode>,
)
