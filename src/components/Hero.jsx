import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CONTACT, ROLES } from '../data/portfolio'
import { withBase } from '../data/site'
import Particles from './Particles'
import ResumeLink from './ResumeLink'

const profile = withBase('/profile.png')

function Typing() {
  const [text, setText] = useState(ROLES[0])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setText(ROLES[0])
      return undefined
    }

    let roleIndex = 0
    let charIndex = ROLES[0].length
    let deleting = true
    let timer

    const tick = () => {
      const word = ROLES[roleIndex]
      if (!deleting) {
        charIndex += 1
        setText(word.slice(0, charIndex) || ROLES[roleIndex])
        if (charIndex >= word.length) {
          deleting = true
          timer = window.setTimeout(tick, 1600)
          return
        }
      } else {
        charIndex -= 1
        if (charIndex <= 0) {
          deleting = false
          roleIndex = (roleIndex + 1) % ROLES.length
          charIndex = 0
          setText(ROLES[roleIndex].slice(0, 1))
          timer = window.setTimeout(tick, 400)
          return
        }
        setText(word.slice(0, charIndex))
      }
      timer = window.setTimeout(tick, deleting ? 45 : 85)
    }

    timer = window.setTimeout(tick, 1600)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div className="typing" aria-live="polite">
      <span>{text}</span>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <Particles />
      <div className="wrap">
        <div>
          <div className="eyebrow">
            <span className="dot" /> 8.5+ years · 800K+ users · 15+ engineers led
          </div>
          <h1>
            <span className="grad">Parag Sharma</span>
            <span className="sr-only">, Senior Software Engineer and Technical Lead</span>
          </h1>
          <Typing />
          <p className="lead">
            I help growing products stay fast, stable, and easier to release. I work as a hands-on technical lead, close
            to the architecture, the code, and the team that ships it.
          </p>
          <div className="ctas">
            <Link className="btn btn-primary" to="/projects/">
              See the work
            </Link>
            <ResumeLink className="btn btn-ghost" />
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
    </section>
  )
}
