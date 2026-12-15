import { useEffect, useRef } from 'react'
export default function Cursor() {
  const dot = useRef(null), ring = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return
    let x = 0, y = 0, rx = 0, ry = 0, raf
    const move = e => {
      x = e.clientX; y = e.clientY
      dot.current.style.transform = `translate(${x}px,${y}px)`
      ring.current.classList.toggle('big', !!e.target.closest('a,button,input,textarea'))
    }
    const loop = () => {
      rx += (x - rx) * 0.15; ry += (y - ry) * 0.15
      ring.current.style.transform = `translate(${rx}px,${ry}px)`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('mousemove', move)
    loop()
    return () => { window.removeEventListener('mousemove', move); cancelAnimationFrame(raf) }
  }, [])
  return <><div ref={ring} className="cur-ring" /><div ref={dot} className="cur-dot" /></>
}
