import { APPROACH } from '../data/portfolio'

export default function Approach() {
  return (
    <section id="approach">
      <div className="wrap">
        <div className="sec-title reveal">How I work</div>
        <h2 className="reveal">Principles behind the delivery</h2>
        <div className="approach-grid">
          {APPROACH.map((item, index) => (
            <article className={`glass ap reveal d${(index % 3) + 1}`} key={item.title}>
              <div className="ap-ico">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
