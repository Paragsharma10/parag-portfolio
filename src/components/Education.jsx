import { EDUCATION } from '../data/portfolio'

export default function Education() {
  return (
    <section id="education">
      <div className="wrap">
        <div className="sec-title reveal">Education &amp; Awards</div>
        <h2 className="reveal">Foundations and recognition</h2>
        <div className="edu-grid">
          {EDUCATION.map((item, index) => (
            <div className={`glass edu reveal ${index ? `d${index}` : ''}`} key={item.degree}>
              <div className="deg">{item.degree}</div>
              <div className="inst">{item.school}</div>
              <div className="yr">{item.years}</div>
            </div>
          ))}
          <div className="glass edu award reveal d2">
            <div className="trophy">🏆</div>
            <div className="deg">Power Performer Award (2x), Cendyn</div>
            <div className="yr">Recognized in consecutive years for consistently high-impact delivery.</div>
          </div>
        </div>
      </div>
    </section>
  )
}
