import { SKILLS } from '../data'

export default function Skills() {
  return (
    <section id="skills" className="skills plaster" aria-labelledby="skills-title">
      <div className="wrap">
        <h2 id="skills-title">Skills</h2>
        <dl>
          {SKILLS.map((s) => (
            <div key={s.group}><dt>{s.group}</dt><dd>{s.items}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  )
}
