import { PROFILE } from '../data'
import SocialLinks from './SocialLinks'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-text">
        <p className="mono eyebrow">&lt; Hello, world /&gt; I'm</p>
        <h1 className="gradient-text">{PROFILE.name}</h1>
        <h2 className="role">{PROFILE.role}</h2>
        <p className="headline">Building Digital Experiences Through Code.</p>
        <p className="muted">BCA graduate and MCA student with full stack training and a Python internship, turning ideas into clean, responsive and useful web applications.</p>
        <div className="btn-row">
          <a href="#projects" className="btn primary">View Projects</a>
          <a href={PROFILE.resume} download="Divya_Bharathi_Resume.pdf" className="btn ghost">Download Resume</a>
        </div>
        <SocialLinks />
      </div>
      <div className="hero-photo">
        <div className="ring">
          <div className="photo glass" style={{ padding: 0, overflow: "hidden", borderRadius: "50%" }}>
            <img src="/profile.jpg" alt={PROFILE.name} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", display: "block" }} />
          </div>
        </div>
        <span className="chip c1 mono">React</span>
        <span className="chip c2 mono">Python</span>
        <span className="chip c3 mono">SQL</span>
      </div>
    </section>
  )
}