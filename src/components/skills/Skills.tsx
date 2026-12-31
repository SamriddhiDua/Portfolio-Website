import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Container } from '../layout/Container'
import './skills.css'

const categories = [
  { id: 'languages', title: 'Languages', items: ['Java', 'C', 'JavaScript', 'SQL'] },
  { id: 'backend', title: 'Backend Engineering', items: ['Spring Boot', 'REST APIs', 'PostgreSQL'] },
  { id: 'frontend', title: 'Frontend Development', items: ['React', 'HTML', 'CSS'] },
  { id: 'tools', title: 'Tools & Infrastructure', items: ['Git', 'GitHub', 'Docker'] },
  { id: 'interests', title: 'Engineering Interests', items: ['Backend Architecture', 'Applied AI', 'System Design', 'DevOps'] },
] as const

type CategoryFilter = 'all' | (typeof categories)[number]['id']

const filters: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'languages', label: 'Languages' },
  { id: 'backend', label: 'Backend' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'tools', label: 'Tools' },
  { id: 'interests', label: 'Interests' },
]

export function Skills() {
  const [filter, setFilter] = useState<CategoryFilter>('all')
  const reducedMotion = useReducedMotion()
  const visible = categories.filter(category => filter === 'all' || category.id === filter)

  const reveal = (delay = 0) => ({
    initial: reducedMotion ? false as const : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.55, delay: reducedMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  })

  return (
    <section id="skills" className="skills-section" aria-labelledby="skills-title">
      <Container className="skills-container">
        <motion.div className="skills-heading" {...reveal()}>
          <p className="eyebrow skills-label"><span aria-hidden="true">02</span> / Skills</p>
          <h2 id="skills-title">Skills &amp; <em>technical arsenal.</em></h2>
          <p className="skills-intro">Languages, frameworks and tools I use or explore while building software, alongside the engineering areas that interest me.</p>
        </motion.div>

        <div className="skills-filter" role="group" aria-label="Filter skills by category">
          {filters.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          {filter === 'all' ? 'Showing all five categories' : `Showing ${visible[0].title}`}
        </p>

        <div className="skills-index">
          {visible.map(category => {
            const index = categories.findIndex(item => item.id === category.id)
            return (
              <motion.article className="skill-row" key={category.id} {...reveal(index * 0.035)}>
                <div className="skill-category">
                  <span className="skill-number" aria-hidden="true">0{index + 1}</span>
                  <h3>{category.title}</h3>
                </div>
                <ul className="skill-names" aria-label={category.title}>
                  {category.items.map(item => <li key={item}><span>{item}</span></li>)}
                </ul>
              </motion.article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
