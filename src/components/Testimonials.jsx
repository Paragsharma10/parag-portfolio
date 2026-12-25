import { useEffect, useState } from 'react'
import { TESTIMONIALS } from '../data/portfolio'

export default function Testimonials() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % TESTIMONIALS.length)
    }, 6000)
    return () => window.clearInterval(timer)
  }, [index])

  const go = (next) => {
    setIndex((next + TESTIMONIALS.length) % TESTIMONIALS.length)
  }

  return (
    <section id="testimonials">
      <div className="wrap">
        <div className="sec-title reveal">Testimonials</div>
        <h2 className="reveal">What colleagues say</h2>
        <div className="slider reveal">
          <div className="slides">
            {TESTIMONIALS.map((item, i) => {
              const initials = item.name
                .split(' ')
                .map((word) => word[0])
                .slice(0, 2)
                .join('')
              return (
                <div className={`slide glass ${i === index ? 'active' : ''}`} key={item.name}>
                  <blockquote>{item.quote}</blockquote>
                  <div className="who">
                    <div className="av">{initials}</div>
                    <div>
                      <strong>{item.name}</strong>
                      <small>{item.role}</small>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="sctrl">
            <button className="sbtn" type="button" aria-label="Previous" onClick={() => go(index - 1)}>
              ←
            </button>
            <div className="dots">
              {TESTIMONIALS.map((item, i) => (
                <button
                  key={item.name}
                  className={`dot2 ${i === index ? 'active' : ''}`}
                  type="button"
                  aria-label={`Testimonial ${i + 1}`}
                  onClick={() => go(i)}
                />
              ))}
            </div>
            <button className="sbtn" type="button" aria-label="Next" onClick={() => go(index + 1)}>
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
