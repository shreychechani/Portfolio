import { EXPERIENCE } from '../data'

export default function Experience() {
  return (
    <section id="experience" className="experience" aria-labelledby="experience-title">
      <div className="wrap">
        <h2 id="experience-title">Experience</h2>
        {EXPERIENCE.map((job) => (
          <article key={job.org} className="job">
            <div className="job-head">
              <h3>{job.org}</h3>
              <p>{job.role}</p>
              <p>{job.date}</p>
            </div>
            <div className="job-body">
              <p className="lead">{job.lead}</p>
              <ul>{job.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
