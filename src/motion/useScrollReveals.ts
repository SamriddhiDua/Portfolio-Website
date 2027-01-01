import { useEffect, type CSSProperties } from 'react'

// The CSS starts visible. Only a successful observer callback can arm a reveal.
export function useScrollReveals() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const elements = [...document.querySelectorAll<HTMLElement>('[data-reveal]')]
    let observer: IntersectionObserver | undefined

    function show(element: HTMLElement) {
      element.dataset.reveal = 'shown'
      observer?.unobserve(element)
    }
    function onFocus(event: FocusEvent) {
      if (!(event.target instanceof Element)) return
      const element = event.target.closest<HTMLElement>('[data-reveal]')
      if (element) show(element)
    }
    function syncPreference() {
      observer?.disconnect()
      if (preference.matches) {
        elements.forEach(show)
        return
      }
      try {
        observer = new IntersectionObserver(entries => {
          for (const entry of entries) {
            const element = entry.target as HTMLElement
            if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) show(element)
            else element.dataset.reveal = 'pending'
          }
        }, { threshold: 0 })
        elements.filter(element => element.dataset.reveal !== 'shown').forEach(element => observer?.observe(element))
      } catch {
        observer?.disconnect()
        elements.forEach(show)
      }
    }

    syncPreference()
    preference.addEventListener('change', syncPreference)
    document.addEventListener('focusin', onFocus)
    return () => {
      observer?.disconnect()
      preference.removeEventListener('change', syncPreference)
      document.removeEventListener('focusin', onFocus)
      elements.forEach(element => { element.dataset.reveal = '' })
    }
  }, [])
}

export function revealOrder(index: number): CSSProperties {
  return { '--reveal-index': Math.min(index, 3) } as CSSProperties
}
