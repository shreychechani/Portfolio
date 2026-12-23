import { PROCESS } from '../data'

export default function Process() {
  return (
    <section className="process" aria-labelledby="process-title">
      <div className="wrap">
        <h2 id="process-title">How a project goes</h2>
        <ol>
          {PROCESS.map((p) => <li key={p.title}><h3>{p.title}</h3><p>{p.text}</p></li>)}
        </ol>
      </div>
    </section>
  )
}
