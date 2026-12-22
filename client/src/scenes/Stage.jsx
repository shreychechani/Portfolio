import { useEffect, useRef, useState } from 'react'

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Plays a looping scene while it is on screen. `children` is a function of time
// in seconds, so any moment can be drawn. Each step can be clicked to jump to it.
export default function Stage({ label, steps, length, small, children }) {
  const ref = useRef(null)
  const clock = useRef(0)
  const [t, setT] = useState(() => (calm() ? steps.at(-1).at - 0.1 : 0))
  const [playing, setPlaying] = useState(() => !calm())

  useEffect(() => {
    if (!playing) return
    let frame = 0
    let last = 0
    const tick = (now) => {
      const dt = (now - last) / 1000
      if (dt > 0.03) {
        last = now
        clock.current = (clock.current + Math.min(dt, 0.1)) % length
        setT(clock.current)
      }
      frame = requestAnimationFrame(tick)
    }
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame)
      if (!e.isIntersecting) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }, { threshold: 0.3 })
    seen.observe(ref.current)
    return () => { seen.disconnect(); cancelAnimationFrame(frame) }
  }, [playing, length])

  const now = steps.findLastIndex((s) => t >= s.at)
  const seek = (n) => {
    // While paused, jump to the end of the step so its result is visible
    const end = (steps[n + 1]?.at ?? length) - 0.1
    clock.current = playing ? steps[n].at : end
    setT(clock.current)
  }

  return (
    <figure ref={ref} className={`stage ${small ? 'stage-small' : ''}`}>
      <div className="stage-view" role="img" aria-label={label}>
        <div className="stage-inner" aria-hidden="true">{children(t)}</div>
      </div>
      <figcaption>
        <ol className="stage-steps">
          {steps.map((s, n) => {
            const end = steps[n + 1]?.at ?? length
            const done = Math.min(1, Math.max(0, (t - s.at) / (end - s.at)))
            return (
              <li key={s.name}>
                <button type="button" onClick={() => seek(n)} aria-current={n === now ? 'step' : undefined}>
                  <i style={{ transform: `scaleX(${done})` }} />
                  {s.name}
                </button>
              </li>
            )
          })}
        </ol>
        <button className="stage-play" type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause animation' : 'Play animation'}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
            {playing ? <path d="M3 2h4v14H3zM11 2h4v14h-4z" /> : <path d="M4 2l12 7-12 7z" />}
          </svg>
        </button>
        <p>{steps[Math.max(0, now)].note}</p>
      </figcaption>
    </figure>
  )
}
