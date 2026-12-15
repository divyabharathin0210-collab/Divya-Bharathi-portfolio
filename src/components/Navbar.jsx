import { useEffect, useState } from 'react'
import { NAV } from '../data'

export default function Navbar({ theme, toggle }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const cur = NAV.filter(id => document.getElementById(id)?.getBoundingClientRect().top < 140).pop()
      if (cur) setActive(cur)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`} style={{ position: 'relative' }}>
      <a href="#home" className="logo">DB<span>.</span></a>
      <nav className={open ? 'links open' : 'links'}>
        {NAV.map(id => (
          <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>{id}</a>
        ))}
      </nav>
      {open && (
        <div style={{
          position: 'absolute', top: '68px', right: '16px', width: '210px',
          background: 'rgba(255,255,255,0.12)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.25)',
          borderRadius: '16px', padding: '10px', display: 'flex', flexDirection: 'column', gap: '4px',
          zIndex: 100, boxShadow: '0 20px 40px rgba(0,0,0,0.35)'
        }}>
          {NAV.map(id => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}
              style={{
                padding: '11px 14px', borderRadius: '10px', color: '#fff', fontSize: '15px',
                fontWeight: active === id ? '700' : '500', textTransform: 'capitalize', textDecoration: 'none',
                background: active === id ? 'rgba(255,255,255,0.22)' : 'transparent'
              }}>{id}</a>
          ))}
        </div>
      )}
      <div className="nav-actions">
        <button className="icon-btn" onClick={toggle} aria-label="Toggle theme">{theme === 'dark' ? '☀' : '☾'}</button>
        <button className="icon-btn burger" onClick={() => setOpen(!open)} aria-label="Menu">{open ? '✕' : '☰'}</button>
      </div>
    </header>
  )
}