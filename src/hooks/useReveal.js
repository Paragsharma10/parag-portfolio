import { useEffect } from 'react'

export function useReveal(ready, routeKey) {
  useEffect(() => {
    if (!ready) return undefined

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const nodes = document.querySelectorAll('.reveal')

    if (reduce) {
      nodes.forEach((el) => el.classList.add('in'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )

    nodes.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ready, routeKey])
}
