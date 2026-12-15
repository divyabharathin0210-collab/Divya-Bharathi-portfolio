import { useState } from 'react'
import Section from './Section'
import Reveal from './Reveal'
import SocialLinks from './SocialLinks'
import { PROFILE } from '../data'

export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', subject: '', message: '' })
  const [note, setNote] = useState('')
  const set = k => e => setF({ ...f, [k]: e.target.value })

  const submit = e => {
    e.preventDefault()
    if (!PROFILE.email) return setNote('Add your email in src/data.js to enable sending.')
    const body = `${f.message}\n\n— ${f.name} (${f.email})`
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${PROFILE.email}&su=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(body)}`
    window.open(gmailUrl, '_blank')
    setNote('Opening Gmail... Your message is ready to send!')
  }

  return (
    <Section id="contact" index={6} title="Contact">
      <div className="contact-grid">
        <Reveal>
          <h3>Let's build something together.</h3>
          <p className="muted">Open to Full Stack Developer opportunities. Send a message or reach out on social media.</p>
          <p className="mono">{PROFILE.email ? <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a> : 'Email: add yours in src/data.js'}</p>
          <SocialLinks />
        </Reveal>
        <Reveal delay={150}>
          <form className="glass card form" onSubmit={submit}>
            <input required placeholder="Name" value={f.name} onChange={set('name')} />
            <input required type="email" placeholder="Email" value={f.email} onChange={set('email')} />
            <input required placeholder="Subject" value={f.subject} onChange={set('subject')} />
            <textarea required rows="5" placeholder="Message" value={f.message} onChange={set('message')} />
            <button className="btn primary" type="submit">Send Message</button>
            {note && <p className="muted small-text">{note}</p>}
          </form>
        </Reveal>
      </div>
    </Section>
  )
}