import { useState } from 'react'
import plant from '../assets/real/plant.webp'
import vase from '../assets/real/vase.webp'

// Delta Radar: say what you work on, and at most three papers come off the shelf
const SHEET = 924
const BOOKS = [[0, 54], [54, 45], [99, 61], [160, 50], [210, 40], [250, 58], [308, 54], [362, 45], [407, 61], [468, 50], [518, 40], [558, 58], [616, 54], [670, 45], [715, 61], [776, 50], [826, 40], [866, 58]]
const TOPICS = [
  ['Robots', [2, 9, 15], ['Teaching a robot to tidy a room', 'Hands that feel what they hold', 'When a robot should ask for help']],
  ['Medicine', [0, 7, 12], ['Reading X-rays with less data', 'Spotting a wrong diagnosis', 'Questions doctors really ask']],
  ['Languages', [5, 10, 17], ['Translating with very few examples', 'Speech in noisy streets', 'One model, two hundred languages']],
  ['Online safety', [1, 14], ['Bugs that attackers can reach', 'Stopping fake messages']],
]

export default function Shelf() {
  const [topic, setTopic] = useState(0)
  const [, out, titles] = TOPICS[topic]
  const row = (from, to) => BOOKS.slice(from, to).map(([x, w], k) => {
    const n = from + k
    return <i key={n} className={`book ${out.includes(n) ? 'out' : ''}`} style={{ '--w': w, backgroundSize: `${(SHEET / w) * 100}% 100%`, backgroundPosition: `${(x / (SHEET - w)) * 100}% 0` }} />
  })
  return (
    <figure className="toy shelf">
      <div className="case" role="img" aria-label={`A bookshelf. ${titles.length} of 18 books are pulled out.`}>
        <div className="board">{row(0, 9)}<img src={plant} alt="" width="296" height="471" loading="lazy" /></div>
        <div className="board"><img src={vase} alt="" width="150" height="454" loading="lazy" />{row(9, 18)}</div>
      </div>
      <figcaption>
        <p className="toy-said" id="shelf-ask">What are you working on?</p>
        <div className="chips" role="group" aria-labelledby="shelf-ask">
          {TOPICS.map(([name], n) => <button key={name} type="button" aria-pressed={n === topic} onClick={() => setTopic(n)}>{name}</button>)}
        </div>
        <ul aria-live="polite">{titles.map((t) => <li key={t}>{t}</li>)}</ul>
        <p className="toy-note">Three at most, and fewer on a quiet day. These titles are made up.</p>
      </figcaption>
    </figure>
  )
}
