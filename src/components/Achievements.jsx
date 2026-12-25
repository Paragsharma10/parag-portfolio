import { ACHIEVEMENTS, EDGE } from '../data/portfolio'

export default function Achievements() {
  return (
    <>
      <section id="achievements">
        <div className="wrap">
          <div className="sec-title reveal">Achievements</div>
          <h2 className="reveal">Results that moved the product</h2>
          <p className="pintro reveal">
            The work is measured in production: faster pages, shorter releases, higher engagement, and platforms that
            stayed reliable as usage grew.
          </p>
          <div className="achieve-grid">
            {ACHIEVEMENTS.map((item, index) => (
              <article className={`glass achieve-card reveal d${(index % 3) + 1}`} key={item.label}>
                <div className="metric">{item.metric}</div>
                <h3>{item.label}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="edge">
        <div className="wrap">
          <div className="sec-title reveal">Why this work stands out</div>
          <h2 className="reveal">The difference shows up in the work</h2>
          <div className="approach-grid">
            {EDGE.map((item, index) => (
              <article className={`glass ap reveal d${(index % 3) + 1}`} key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
