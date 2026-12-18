import { Link } from 'react-router-dom'
import Photo from '../../components/Photo'
import { school } from '../../school'

export default function Home() {
  return (
    <main>
      <section className="hero">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M53 0 C62 24 83 45 83 76 C83 87 81 94 79 100" />
          <path d="M59.5 0 C68 24 87 45 87 76 C87 87 85.5 94 84 100" />
          <path d="M62.5 0 C71 24 89 45 89 76 C89 87 88 94 86.5 100" />
        </svg>
        <h1>Welcome To<br />{school.name}</h1>
        <a className="down" href="#welcome" aria-label="Scroll down">⌄</a>
      </section>

      <section id="welcome" className="welcome">
        <Photo file="campus.png" alt={`${school.name} campus`} />
        <div className="welcome-card">
          <h2>Welcome to {school.name}</h2>
          {school.welcome.map((p) => <p key={p}>{p}</p>)}
        </div>
      </section>

      <section className="block">
        <h2>Principal's Message</h2>
        <p className="lead">Dedicated professionals driving our success</p>
        <div className="principal">
          <Photo file="principal.jpg" alt={school.principal.name} />
          <div>
            <h3>{school.principal.name}</h3>
            <p className="soft">Principal</p>
            <blockquote>“{school.principal.message}”</blockquote>
          </div>
        </div>
      </section>

      <section className="tint">
        <div className="block split">
          <Photo file="motto.jpg" alt="" />
          <div>
            <h2>School Motto</h2>
            <p className="motto" lang="si">{school.motto.text}</p>
            <p>{school.motto.meaning}</p>
          </div>
        </div>
      </section>

      <section className="block split">
        <div>
          <h2>School Highlights</h2>
          <p className="lead">Key achievements, facilities, and activities that reflect our school’s excellence and student success.</p>
          {school.highlights.map(([icon, title, text]) => (
            <div className="feature" key={title}><span aria-hidden="true">{icon}</span><div><h3>{title}</h3><p>{text}</p></div></div>
          ))}
        </div>
        <Photo file="highlights.jpg" alt="" />
      </section>

      <section className="intake">
        <p>Intake {school.intakeYear}</p>
        <h2>Apply for A/L Admission</h2>
        <Link className="cta" to="/al-registration">Apply Now</Link>
      </section>

      <section className="block centre">
        <h2>{school.studentCount} students<br />have chosen our college for their academic journey.</h2>
        <p>Entrust us with your education and pursue your career with confidence</p>
        <Link className="cta" to="/contact">Contact us</Link>
      </section>
    </main>
  )
}
