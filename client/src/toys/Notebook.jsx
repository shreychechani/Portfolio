import { useState } from 'react'
import marker from '../assets/real/marker.webp'

// A small GPT-2: to write a word, the AI looks back at the words before it
const WORDS = ['I', 'left', 'my', 'umbrella', 'on', 'the', 'bus', 'and', 'got', 'wet']
const NEAR = 3

export default function Notebook() {
  const [word, setWord] = useState(9)
  const [near, setNear] = useState(false)
  const back = near ? Math.min(NEAR - 1, word) : word

  return (
    <figure className="toy notebook">
      <div className="page">
        <p>
          {WORDS.map((w, n) => {
            const lit = n < word && n >= word - back
            return (
              <button key={n} type="button" className={n === word ? 'me' : lit ? 'lit' : ''} style={{ '--n': word - n }} aria-pressed={n === word} onClick={() => setWord(n)}>
                {w}{n === word && <img src={marker} alt="" width="420" height="143" />}
              </button>
            )
          })}
        </p>
      </div>
      <figcaption>
        <div className="switch" role="group" aria-label="How far back it looks">
          <button type="button" aria-pressed={!near} onClick={() => setNear(false)}>Look at everything</button>
          <button type="button" aria-pressed={near} onClick={() => setNear(true)}>Look nearby only</button>
        </div>
        <p className="toy-said" aria-live="polite">
          {word === 0 ? 'This is the first word, so there’s nothing to look back at. Tap a later one.'
            : near ? `For “${WORDS[word]}” it reads only the nearest ${back === 1 ? 'word' : `${back} words`}. On a long page, that skips about nine out of ten look-ups.`
              : `For “${WORDS[word]}” it reads ${back === 1 ? 'the one word' : `all ${back} words`} before it. Tap another word.`}
        </p>
      </figcaption>
    </figure>
  )
}
