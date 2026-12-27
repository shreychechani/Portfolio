import { useEffect, useState } from 'react'

// Land registry: the chain keeps a fingerprint of the deed. Change one letter and it no longer matches.
const DEED = 'Plot 14, Mansarovar, owned by Asha Mehta'

const print = async (text) => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)))

function Mosaic({ bytes, label }) {
  return (
    <svg viewBox="0 0 80 80" role="img" aria-label={label}>
      {Array.from(bytes ?? Array(32).fill(0)).flatMap((b, i) => [b >> 4, b & 15].map((v, k) => {
        const n = i * 2 + k
        return <rect key={n} x={(n % 8) * 10} y={Math.floor(n / 8) * 10} width="10" height="10" fill={v > 11 ? 'var(--real)' : 'var(--ink)'} opacity={v > 11 ? 1 : v / 14} />
      }))}
    </svg>
  )
}

export default function Deed() {
  const [text, setText] = useState(DEED)
  const [saved, setSaved] = useState(null)
  const [now, setNow] = useState(null)

  useEffect(() => { print(DEED).then(setSaved, () => {}) }, [])
  useEffect(() => {
    let live = true
    print(text).then((b) => live && setNow(b), () => {})
    return () => { live = false }
  }, [text])

  const same = text === DEED
  return (
    <figure className={`toy deed ${same ? '' : 'broken'}`}>
      <label htmlFor="deed-text">Change one letter of this deed</label>
      <textarea id="deed-text" rows="2" maxLength="90" spellCheck="false" value={text} onChange={(e) => setText(e.target.value)} />
      <div className="deed-prints">
        <div><Mosaic bytes={saved} label="Fingerprint on the chain" /><p>On the chain</p></div>
        <span aria-hidden="true">{same ? '=' : '≠'}</span>
        <div><Mosaic bytes={now} label="Fingerprint of this deed" /><p>This deed</p></div>
      </div>
      <figcaption>
        <p className="toy-said" aria-live="polite">{same ? 'The fingerprints match, so the deed is genuine.' : 'Caught. One small change gives a completely different fingerprint.'}</p>
        {!same && <button className="btn" type="button" onClick={() => setText(DEED)}>Put it back</button>}
      </figcaption>
    </figure>
  )
}
