import Reveal from './Reveal'
export default function Section({ id, index, title, children }) {
  return (
    <section id={id} className="section">
      <Reveal><h2 className="sec-title"><span>0{index}</span>{title}</h2></Reveal>
      {children}
    </section>
  )
}
