import { Database, Network, Sparkles } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Container } from '../layout/Container'
import './about.css'

const identity = [
  ['Discipline', 'Computer Science Engineering'],
  ['College', 'Chandigarh Engineering College'],
  ['Graduation', '2028'],
  ['CGPA', '8.67/10'],
]

const pillars = [
  {
    title: 'Backend Engineering',
    icon: Database,
    description: 'Building APIs and application layers that connect business logic with persistent data.',
    technologies: ['Java', 'Spring Boot', 'PostgreSQL'],
  },
  {
    title: 'Applied AI',
    icon: Sparkles,
    description: 'Exploring practical AI integration and how intelligent workflows can support useful applications.',
    technologies: ['Gemini API', 'AI integration'],
  },
  {
    title: 'Systems Engineering',
    icon: Network,
    description: 'Understanding networking, concurrency and infrastructure through system design and internal behavior.',
    technologies: ['C', 'Networking', 'Docker'],
  },
]

export function About() {
  const reducedMotion = useReducedMotion()
  const reveal = (delay = 0) => ({
    initial: reducedMotion ? false as const : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.55, delay: reducedMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  })

  return (
    <section id="about" className="about-section" aria-labelledby="about-title">
      <Container className="about-container">
        <motion.div className="about-heading" {...reveal()}>
          <p className="eyebrow about-label"><span aria-hidden="true">01</span> / About me</p>
          <h2 id="about-title">Beyond writing code, I enjoy understanding <em>how systems work.</em></h2>
        </motion.div>

        <motion.div className="about-narrative" {...reveal(0.05)}>
          <p>I’m a Computer Science Engineering student who enjoys exploring the engineering behind useful software. My interests lie in backend development, system architecture and practical applications of AI.</p>
          <p>I like understanding how individual components connect, how data moves through systems, and how thoughtful engineering decisions translate into reliable software.</p>
        </motion.div>

        <motion.dl className="identity-strip" {...reveal(0.05)}>
          {identity.map(([label, value]) => (
            <div key={label} className="identity-item">
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </motion.dl>

        <div className="pillars-heading">
          <p className="eyebrow">Engineering pillars</p>
          <span aria-hidden="true" />
        </div>
        <div className="pillar-grid">
          {pillars.map(({ title, icon: Icon, description, technologies }, index) => (
            <motion.article key={title} className="pillar" {...reveal(index * 0.07)}>
              <div className="pillar-top" aria-hidden="true">
                <Icon size={23} strokeWidth={1.5} />
                <span>0{index + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <ul className="pillar-tags" aria-label={title + ' technologies'}>
                {technologies.map(technology => <li key={technology}>{technology}</li>)}
              </ul>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  )
}
