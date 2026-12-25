import { useEffect, useState } from 'react'
import profile from '../assets/profile.png'
import { CONTACT, ROLES } from '../data/portfolio'
import Particles from './Particles'

function Typing() {
  const [text, setText] = useState('')

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setText(ROLES[0])
      return undefined
    }

    let roleIndex = 0
    let charIndex = 0
    let deleting = false
    let timer

    const tick = () => {
      const word = ROLES[roleIndex]
      if (!deleting) {
        charIndex += 1
        setText(word.slice(0, charIndex))
        if (charIndex === word.length) {
          deleting = true
          timer = window.setTimeout(tick, 1600)
          return
        }
      } else {
        charIndex -= 1
        setText(word.slice(0, charIndex))
        if (charIndex === 0) {
          deleting = false
          roleIndex = (roleIndex + 1) % ROLES.length
          timer = window.setTimeout(tick, 400)
          return
        }
      }
      timer = window.setTimeout(tick, deleting ? 45 : 85)
    }

    timer = window.setTimeout(tick, 85)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div className="typing">
      <span>{text}</span>
    </div>
  )
}

export default function Hero() {
  return (
    <header className="hero" id="top" role="banner">
      <Particles />
      <div className="wrap">
        <div>
          <div className="eyebrow">
            <span className="dot" /> Open to Senior Engineer &amp; Tech Lead roles
          </div>
          <h1>
            <span className="grad">Parag Sharma</span>
          </h1>
          <Typing />
          <p className="lead">
            Building scalable, high-performance platforms across PHP/Laravel, modern JavaScript and AI-enabled products.
            8.5+ years of leading engineering teams and delivering systems used by hundreds of thousands of users.
          </p>
          <div className="ctas">
            <a className="btn btn-primary" href="#contact">
              Get in touch
            </a>
            <a className="btn btn-ghost" href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn →
            </a>
          </div>
        </div>
        <div className="avatar-wrap">
          <div className="ring" />
          <div className="orbit" />
          <img alt="Parag Sharma, Senior Software Engineer and Technical Lead" width="300" height="300" src={profile} />
        </div>
      </div>
      <div className="scroll-hint">Scroll</div>
    </header>
  )
}
