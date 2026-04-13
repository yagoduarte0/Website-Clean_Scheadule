import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function useScrollAnimation() {
  const location = useLocation()
  useEffect(() => {
    const els = document.querySelectorAll('.fade-up')
    if (!els.length) return
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 }
    )
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [location.pathname])
}
