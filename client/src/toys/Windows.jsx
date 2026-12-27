import { useEffect, useState } from 'react'
import open from '../assets/real/win-open.webp'
import shut from '../assets/real/win-shut.webp'

// Ravel: an app is a building, and each security warning is an open window.
// The counts are from our benchmark. Which windows get a ladder is made up.
const REAL = [3, 20, 26, 37, 42, 49, 58]
const WINDOWS = Array.from({ length: 60 }, (_, n) => n)
const START = '60 windows are open. Only 7 can be reached from the street. Tap one to check it.'

const wide = [['(min-width: 1100px)', 15], ['(min-width: 600px)', 10]]
const columns = () => wide.find(([q]) => matchMedia(q).matches)?.[1] ?? 6

export default function Windows() {
  const [cols, setCols] = useState(columns)
  const [seen, setSeen] = useState([])
  const [torch, setTorch] = useState(false)

  useEffect(() => {
    const fit = () => setCols(columns())
    addEventListener('resize', fit)
    return () => removeEventListener('resize', fit)
  }, [])

  const rows = 60 / cols
  const found = seen.filter((n) => REAL.includes(n)).length
  const done = torch || found === 7
  const last = seen.at(-1)
  const said = torch
    ? `Ravel checked all 60. 53 are safe to leave. 7 can be climbed into, and all 7 were real problems.${seen.length ? ` You had checked ${seen.length} by hand.` : ''}`
    : found === 7 ? `You found all 7, after checking ${seen.length} windows by hand.`
      : last === undefined ? START
        : REAL.includes(last) ? 'Danger. There’s a ladder up to this one. Fix it first.' : 'Safe. Nobody can reach this one from the street.'

  return (
    <figure className="toy windows">
      <div className={`wall ${torch ? 'torch' : ''}`} style={{ '--cols': cols, '--rows': rows }}>
        {WINDOWS.map((n) => {
          const real = REAL.includes(n), row = Math.floor(n / cols)
          const checked = torch || seen.includes(n)
          const state = checked ? (real ? 'real' : 'safe') : ''
          return (
            <div key={n} className={`bay ${state}`} style={{ '--col': n % cols, '--drop': rows - row }}>
              <button type="button" disabled={checked} onClick={() => setSeen([...seen, n])} aria-label={`Window ${n + 1}${checked ? (real ? ', can be reached' : ', safe') : ''}`}>
                <img src={open} alt="" width="180" height="234" loading="lazy" />
                <img className="shut" src={shut} alt="" width="180" height="234" loading="lazy" />
              </button>
              {real && checked && <i className="ladder" />}
            </div>
          )
        })}
      </div>
      <figcaption className="wrap">
        <p className="toy-said" aria-live="polite">{said}</p>
        <div className="actions">
          {done
            ? <button className="btn" type="button" onClick={() => { setSeen([]); setTorch(false) }}>Start again</button>
            : <button className="btn btn-solid" type="button" onClick={() => setTorch(true)}>Let Ravel check them all</button>}
        </div>
      </figcaption>
    </figure>
  )
}
