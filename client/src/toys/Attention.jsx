import { useEffect, useRef, useState } from 'react'

// GPT-2 with sparse attention: which earlier words does each word look back at?
const WORDS = ['the', 'cat', 'sat', 'on', 'the', 'warm', 'mat']
const NEAR = 3

export default function Attention() {
  const line = useRef(null)
  const [mid, setMid] = useState([])
  const [box, setBox] = useState({ w: 0, h: 0 })
  const [word, setWord] = useState(6)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const el = line.current
    const seen = new ResizeObserver(() => {
      const from = el.getBoundingClientRect()
      setMid([...el.children].map((b) => { const r = b.getBoundingClientRect(); return r.left - from.left + r.width / 2 }))
      setBox({ w: from.width, h: Math.min(230, from.width * 0.3) })
    })
    seen.observe(el)
    return () => seen.disconnect()
  }, [])

  const looks = (n) => n <= word && (!near || word - n < NEAR)
  const pairs = WORDS.reduce((sum, _, n) => sum + (near ? Math.min(NEAR, n + 1) : n + 1), 0)

  return (
    <figure className="toy attention">
      <svg width={box.w} height={box.h} viewBox={`0 0 ${box.w || 1} ${box.h || 1}`} aria-hidden="true">
        {mid.length > 0 && WORDS.map((_, n) => {
          if (n >= word) return null
          const a = mid[n], b = mid[word], tall = Math.min(box.h - 6, ((b - a) / box.w) * box.h * 1.1 + 14)
          return <path key={`${word}-${n}`} className={looks(n) ? 'on' : ''} pathLength="1" d={`M${b} ${box.h}C${b} ${box.h - tall * 1.33} ${a} ${box.h - tall * 1.33} ${a} ${box.h}`} style={{ strokeWidth: 3 + (6 - (word - n)) * 0.9 }} />
        })}
      </svg>
      <div className="attention-line" ref={line}>
        {WORDS.map((w, n) => (
          <button key={n} type="button" className={n === word ? 'me' : looks(n) ? 'on' : ''} aria-pressed={n === word} onClick={() => setWord(n)} onPointerEnter={(e) => e.pointerType === 'mouse' && setWord(n)}>{w}</button>
        ))}
      </div>
      <figcaption>
        <div className="switch" role="group" aria-label="How far each word looks back">
          <button type="button" aria-pressed={!near} onClick={() => setNear(false)}>Look at everything</button>
          <button type="button" aria-pressed={near} onClick={() => setNear(true)}>Look nearby only</button>
        </div>
        <p className="toy-said" aria-live="polite">
          {near
            ? `${pairs} comparisons instead of 28. On 2,048 pieces of text, the window in our code skips 91% of them.`
            : `${pairs} comparisons for 7 words. Double the text and the work grows about four times.`}
        </p>
      </figcaption>
    </figure>
  )
}
