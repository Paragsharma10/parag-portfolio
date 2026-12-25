import { useEffect, useRef, useState } from 'react'
import { STATS } from '../data/portfolio'

function Counter({ count, decimals }) {
  const ref = useRef(null)
  const [value, setValue] = useState(count)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(count)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        setValue(0)
        const duration = 1600
        let start = null

        const step = (ts) => {
          if (!start) start = ts
          const progress = Math.min((ts - start) / duration, 1)
          const eased = 1 - (1 - progress) ** 3
          setValue(Number((count * eased).toFixed(decimals)))
          if (progress < 1) requestAnimationFrame(step)
          else setValue(count)
        }

        requestAnimationFrame(step)
      },
      { threshold: 0.5 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [count, decimals])

  return <span ref={ref}>{value.toFixed(decimals)}</span>
}

function StatCard({ stat, delay }) {
  const onMove = (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    card.style.transform = `perspective(700px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`
  }

  return (
    <div
      className={`glass stat reveal ${delay}`}
      onMouseMove={onMove}
      onMouseLeave={(event) => {
        event.currentTarget.style.transform = ''
      }}
    >
      <div className="num">
        <Counter count={stat.count} decimals={stat.decimals} />
        {stat.suffix}
      </div>
      <div className="lbl">{stat.label}</div>
    </div>
  )
}

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="sec-title reveal">About</div>
        <h2 className="reveal">A technical lead who still ships production results</h2>
        <div className="about-grid">
          <div className="glass about-text reveal">
            <p>
              I am a Senior Software Engineer and Technical Lead with 8.5+ years of experience building and scaling
              full-stack, backend, and AI-enabled products for global users.
            </p>
            <p>
              I own architecture and delivery on systems that have to stay reliable after launch. That includes
              performance work, CI/CD, stakeholder alignment, and mentoring engineers who ship into the same production
              platform.
            </p>
            <p>
              I have led teams of 15+ engineers, scaled platforms serving 800K+ users and managing 60M+ records, and helped
              grow monthly active users from 10K to 80K.
            </p>
            <p>
              The difference is measurable: faster pages, shorter releases, higher engagement, and teams that can deliver
              without waiting on each other.
            </p>
            <p>
              <strong>Where the work has landed:</strong> hospitality technology for global hotel brands, AI-powered
              talent and networking platforms, legal-services software, and CRM and integration-heavy business
              applications.
            </p>
          </div>
          <div className="stats">
            {STATS.map((stat, index) => (
              <StatCard key={stat.label} stat={stat} delay={`d${Math.min(index + 1, 3)}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
