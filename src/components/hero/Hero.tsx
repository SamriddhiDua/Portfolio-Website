import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Portrait } from './Portrait'

export function Hero() {
  const reducedMotion = useReducedMotion()
  const reveal = (index: number) => ({
    initial: reducedMotion ? false as const : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  })

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-stage">
        <Portrait />
        <div className="hero-copy">
          <motion.p className="eyebrow hero-eyebrow" {...reveal(0)}>
            Computer Science Engineering Student · Class of 2028
          </motion.p>
          <motion.h1 id="hero-title" className="display-heading hero-title" {...reveal(1)}>
            <span>Build systems</span>
            <span>that solve real</span>
            <span><em>problems.</em></span>
          </motion.h1>
          <motion.p className="hero-intro" {...reveal(2)}>
            I’m a Computer Science Engineering student interested in backend engineering, applied AI and building software that makes a difference.
          </motion.p>
          <motion.p className="hero-specialties" {...reveal(3)}>
            Backend engineering <span>·</span> Applied AI <span>·</span> Systems
          </motion.p>
          <motion.div className="hero-actions" {...reveal(4)}>
            <a className="button-primary" href="#work">Explore My Work <ArrowRight size={18} aria-hidden="true" /></a>
            <a className="button-secondary" href="#contact">Let’s Connect <ArrowUpRight size={17} aria-hidden="true" /></a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
