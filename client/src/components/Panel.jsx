import { useEffect, useRef, useState } from 'react'

// A project drawing. It plays once when scrolled into view, and tilts in 3D
// toward the pointer.
export default function Panel({ children }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); obs.disconnect() }
    }, { threshold: 0.4 })
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const tilt = (e) => {
    if (e.pointerType !== 'mouse') return
    const box = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--rx', `${(0.5 - (e.clientY - box.top) / box.height) * 10}deg`)
    ref.current.style.setProperty('--ry', `${((e.clientX - box.left) / box.width - 0.5) * 12}deg`)
  }
  const rest = () => {
    ref.current.style.setProperty('--rx', '0deg')
    ref.current.style.setProperty('--ry', '0deg')
  }

  return (
    <div ref={ref} className={`feature-visual ${seen ? 'is-seen' : ''}`} onPointerMove={tilt} onPointerLeave={rest}>
      <div className="feature-plane">{children}</div>
    </div>
  )
}
