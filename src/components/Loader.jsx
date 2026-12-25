import { useEffect, useState } from 'react'
import loaderGif from '../assets/loader.gif'

export default function Loader({ onDone }) {
  const [done, setDone] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const hide = () => {
      setDone(true)
      window.setTimeout(() => onDone?.(), reduce ? 0 : 700)
    }

    const delay = reduce ? 0 : 600
    if (document.readyState === 'complete') {
      const timer = window.setTimeout(hide, delay)
      return () => window.clearTimeout(timer)
    }

    const onLoad = () => window.setTimeout(hide, delay)
    window.addEventListener('load', onLoad)
    return () => window.removeEventListener('load', onLoad)
  }, [onDone])

  return (
    <div id="loader" className={done ? 'done' : ''} role="status" aria-live="polite">
      <img src={loaderGif} alt="Loading portfolio" />
      <p>Building portfolio</p>
    </div>
  )
}
