import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Portrait } from './Portrait'

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-stage">
        <Portrait />
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            Computer Science Engineering Student · Class of 2028
          </p>
          <h1 id="hero-title" className="display-heading hero-title">
            <span>Build systems</span>
            <span>that solve real</span>
            <span><em>problems.</em></span>
          </h1>
          <p className="hero-intro">
            I’m a Computer Science Engineering student interested in backend engineering, applied AI and building software that makes a difference.
          </p>
          <p className="hero-specialties">
            Backend engineering <span>·</span> Applied AI <span>·</span> Systems
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#work">Explore My Work <ArrowRight size={18} aria-hidden="true" /></a>
            <a className="button-secondary" href="#contact">Let’s Connect <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </section>
  )
}
