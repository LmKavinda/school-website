import { school } from '../../school'

export default function Contact() {
  return (
    <main className="block">
      <h2>Contact us</h2>
      <address>
        <p>{school.address}</p>
        <p><a href={`tel:${school.phone.replace(/\s/g, '')}`}>{school.phone}</a></p>
        <p><a href={`mailto:${school.email}`}>{school.email}</a></p>
      </address>
    </main>
  )
}
