import Section from './Section'
import Reveal from './Reveal'
export default function Timeline({ id, index, title, items }) {
  return (
    <Section id={id} index={index} title={title}>
      <div className="timeline">
        {items.map((it, i) => (
          <Reveal key={it.title} delay={i * 120}>
            <div className="glass card t-item">
              <h3>{it.title}</h3>
              <p className="mono accent">{it.meta}</p>
              {it.text && <p className="muted">{it.text}</p>}
              {it.tag && <span className="tag">{it.tag}</span>}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
