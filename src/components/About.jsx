import Section from './Section'
import Reveal from './Reveal'
export default function About() {
  const facts = [['BCA', 'Completed'], ['MCA', 'Pursuing'], ['KodNest', 'Full Stack'], ['Python', 'Internship']]
  return (
    <Section id="about" index={1} title="About Me">
      <div className="about-grid">
        <Reveal>
          <p>I'm Divya Bharathi, an aspiring Full Stack Developer. I completed my Bachelor of Computer Applications and I'm now pursuing an online Master of Computer Applications while sharpening my practical skills.</p>
          <p>My journey includes Full Stack Developer training at KodNest and a Python internship at Vault of Codes, where I learned to move from concepts to working software. I've built projects with Django, the MERN stack and SQL databases.</p>
          <p>I'm passionate about writing clean code, designing intuitive interfaces and continuously learning. I'm looking for an opportunity to grow as a Full Stack Developer and contribute to real products.</p>
        </Reveal>
        <Reveal delay={150} className="facts">
          {facts.map(([a, b]) => <div key={a} className="glass fact"><strong>{a}</strong><span className="muted">{b}</span></div>)}
        </Reveal>
      </div>
    </Section>
  )
}
