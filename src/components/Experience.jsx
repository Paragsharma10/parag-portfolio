import { EXPERIENCE } from '../data/portfolio'

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <div className="sec-title reveal">Experience</div>
        <h2 className="reveal">Where I&apos;ve made an impact</h2>
        <div className="timeline">
          {EXPERIENCE.map((job) => (
            <div className="glass job reveal" key={job.company}>
              <h3>{job.title}</h3>
              <div className="co">{job.company}</div>
              <div className="meta">{job.meta}</div>
              <ul>
                {job.highlight ? (
                  <li className="achieve">
                    <span className="spark">{job.highlight.icon || '⚡'}</span>
                    <span>
                      <strong>{job.highlight.strong}</strong>
                      {job.highlight.rest}
                    </span>
                  </li>
                ) : null}
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
