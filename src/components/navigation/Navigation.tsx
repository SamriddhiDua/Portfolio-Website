import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Container } from '../layout/Container'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
]

export function Navigation() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    function syncHash() {
      const hash = window.location.hash || '#home'
      if (links.some(link => link.href === hash)) setActive(hash)
    }
    syncHash()
    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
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
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" hidden={!open}>
          {links.map(({ label, href }) => (
            <a key={href} href={href} aria-current={active === href ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <span className="availability"><span className="availability-dot" />Open to SDE Internships</span>
        </nav>
      </Container>
    </header>
  )
}
