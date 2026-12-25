import { useEffect, useState } from 'react'
import { CLIENT_TESTIMONIALS, TESTIMONIALS } from '../data/portfolio'

function TestimonialSlider({ id, eyebrow, title, items, itemLabel }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % items.length)
    }, 6000)
    return () => window.clearInterval(timer)
  }, [index, paused, items.length])

  const go = (next) => {
    setIndex((next + items.length) % items.length)
  }

  return (
    <section id={id}>
      <div className="wrap">
        <div className="sec-title reveal">{eyebrow}</div>
        <h2 className="reveal">{title}</h2>
        <div className="slider reveal">
          <div className="slides" aria-live="polite">
            {items.map((item, i) => {
              const initials = item.name
                .split(' ')
                .map((word) => word[0])
                .slice(0, 2)
                .join('')
              return (
                <div
                  className={`slide glass ${i === index ? 'active' : ''}`}
                  key={item.name}
                  aria-hidden={i === index ? undefined : true}
                >
                  <blockquote>{item.quote}</blockquote>
                  <div className="who">
                    <div className="av" aria-hidden="true">
                      {initials}
                    </div>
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
            <button
              className="sbtn"
              type="button"
              aria-label={`Previous ${itemLabel}`}
              onClick={() => go(index - 1)}
            >
              ←
            </button>
            <button
              className="sbtn pause-btn"
              type="button"
              aria-pressed={paused}
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? 'Play' : 'Pause'}
            </button>
            <div className="dots">
              {items.map((item, i) => (
                <button
                  key={item.name}
                  className={`dot2 ${i === index ? 'active' : ''}`}
                  type="button"
                  aria-label={`Show ${itemLabel} from ${item.name}`}
                  aria-current={i === index ? 'true' : undefined}
                  onClick={() => go(i)}
                />
              ))}
            </div>
            <button className="sbtn" type="button" aria-label={`Next ${itemLabel}`} onClick={() => go(index + 1)}>
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Testimonials() {
  return (
    <>
      <TestimonialSlider
        id="testimonials"
        eyebrow="Recommendations"
        title="What colleagues say"
        items={TESTIMONIALS}
        itemLabel="recommendation"
      />
      <TestimonialSlider
        id="client-testimonials"
        eyebrow="Testimonials"
        title="What clients say"
        items={CLIENT_TESTIMONIALS}
        itemLabel="testimonial"
      />
    </>
  )
}
