import { useEffect, useState } from 'react'
export default function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const f = () => setShow(window.scrollY > 500)
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return <button className={`to-top icon-btn ${show ? 'show' : ''}`} aria-label="Back to top"
    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>
}
