import Section from './Section'
import Reveal from './Reveal'
import { PROJECTS } from '../data'
import { GitHubIcon } from './Icons'
export default function Projects() {
  return (
    <Section id="projects" index={5} title="Projects">
      <div className="projects-grid">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.name} delay={i * 120}>
            <article className="glass card project">
              <p className="mono accent">{p.type}</p>
              <h3>{p.name}</h3>
              <p className="muted">{p.text}</p>
              <div className="tags">{p.tags.map(t => <span key={t} className="tag">{t.replace('*', '')}</span>)}</div>
              <a className="btn ghost small" href={p.github || '#contact'} target={p.github ? '_blank' : undefined} rel="noreferrer"
                 title={p.github ? 'View on GitHub' : 'Add the repo link in src/data.js'}><GitHubIcon /> GitHub</a>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
