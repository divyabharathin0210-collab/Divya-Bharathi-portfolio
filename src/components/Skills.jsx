import Section from './Section'
import Reveal from './Reveal'
import { SKILLS } from '../data'
export default function Skills() {
  return (
    <Section id="skills" index={2} title="Technical Skills">
      <div className="skills-grid">
        {SKILLS.map((s, i) => (
          <Reveal key={s.name} delay={i * 80}>
            <div className="glass card skill">
              <div className="skill-head"><strong>{s.name}</strong><span className="mono">{s.level}%</span></div>
              <div className="bar"><i style={{ '--w': `${s.level}%` }} /></div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
