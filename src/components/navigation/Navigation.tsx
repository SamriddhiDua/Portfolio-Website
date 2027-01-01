import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Container } from '../layout/Container'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
]

export function Navigation() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const targets = links.flatMap(link => {
      const element = document.querySelector<HTMLElement>(link.href)
      return element ? [{ href: link.href, element }] : []
    })
    let positions: { href: string; top: number }[] = []
    let frame = 0
    function measure() {
      positions = targets.map(({ href, element }) => ({ href, top: element.getBoundingClientRect().top + window.scrollY }))
    }
    function update() {
      frame = 0
      const marker = window.scrollY + window.innerHeight * 0.3
      let current = '#home'
      for (const position of positions) if (position.top <= marker) current = position.href
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = positions.at(-1)?.href ?? current
      setActive(current)
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    function onResize() { measure(); onScroll() }
    function syncHash() {
      const hash = window.location.hash || '#home'
      if (links.some(link => link.href === hash)) setActive(hash)
    }
    measure()
    syncHash()
    const resize = new ResizeObserver(onResize)
    if (document.querySelector('main')) resize.observe(document.querySelector('main')!)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    window.addEventListener('hashchange', syncHash)
    return () => {
      resize.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('hashchange', syncHash)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 901px)')
    function onResize() { if (desktop.matches) setOpen(false) }
    window.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onResize)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onResize)
    }
  }, [open])

  return (
    <header className="site-header">
      <Container className="header-inner">
        <a className="wordmark" href="#home" aria-label="CS Engineering, home" onClick={() => setOpen(false)}>
          <span className="brand-dot" aria-hidden="true" />
          <span>CS<span className="brand-divider"> / </span>ENG</span>
        </a>
        <div className="navigation-group">
          <span className="availability"><span className="availability-dot" />Open to SDE Internships</span>
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map(({ label, href }) => (
              <a key={href} href={href} aria-current={active === href ? 'location' : undefined}>{label}</a>
            ))}
          </nav>
        </div>
        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(value => !value)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" data-open={open} inert={!open} aria-hidden={!open}>
          {links.map(({ label, href }) => (
            <a key={href} href={href} aria-current={active === href ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <span className="availability"><span className="availability-dot" />Open to SDE Internships</span>
        </nav>
      </Container>
    </header>
  )
}
