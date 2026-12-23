import { FAQ } from '../data'

export default function Faq() {
  return (
    <section className="faq plaster" aria-labelledby="faq-title">
      <div className="wrap">
        <h2 id="faq-title">Before you ask</h2>
        <div>
          {FAQ.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
