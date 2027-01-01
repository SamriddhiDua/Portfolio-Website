import { useState } from 'react'
import { CircleDot } from 'lucide-react'
import { Container } from '../layout/Container'
import './projects.css'

type Feature = { label: string; title: string; detail: string }
type FeaturedProject = {
  name: string
  type: string
  status: string
  description: string
  highlights: string[]
  technologies: string[]
  features: Feature[]
  note?: string
}

const featured: FeaturedProject[] = [
  {
    name: 'SAMAARO',
    type: 'Student fashion & lifestyle e-commerce',
    status: 'Platform',
    description: 'An e-commerce platform focused on a complete shopping experience for student fashion and lifestyle products.',
    highlights: ['Product catalogue and shopping discovery', 'Cart, wishlist and checkout', 'Customer addresses and order history'],
    technologies: ['React', 'JavaScript', 'Spring Boot', 'PostgreSQL', 'Docker'],
    features: [
      { label: 'Catalogue', title: 'Product catalogue', detail: 'Browse the fashion and lifestyle product catalogue in the shopping interface.' },
      { label: 'Accounts', title: 'Customer accounts', detail: 'Authentication and customer addresses support the account experience.' },
      { label: 'Orders', title: 'Shopping and order management', detail: 'Cart, wishlist, checkout, order management and order history cover the shopping flow.' },
    ],
  },
  {
    name: 'MessMate',
    type: 'AI-assisted food discovery',
    status: 'Prototype',
    description: 'A food discovery and mess-feedback platform prototype exploring practical AI-assisted recommendations.',
    highlights: ['Menu and budget-oriented food discovery', 'AI-assisted recommendations and mess feedback', 'Group ordering prototype'],
    technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'Gemini API'],
    features: [
      { label: 'Discovery', title: 'Food discovery', detail: 'Explore menus and budget-oriented food recommendations with AI assistance.' },
      { label: 'Feedback', title: 'Mess feedback', detail: 'The prototype includes feedback about mess food.' },
      { label: 'Groups', title: 'Group ordering prototype', detail: 'Group ordering is explored as a prototype. Payment and delivery are not connected.' },
    ],
    note: 'Swiggy MCP integration, payment processing and delivery are not connected.',
  },
]

function FeatureExplorer({ project }: { project: FeaturedProject }) {
  const [active, setActive] = useState(0)
  const feature = project.features[active]

  return (
    <div className="project-explorer">
      <div className="explorer-heading">
        <span>Feature explorer</span>
        <span>{project.name}</span>
      </div>
      <div className="explorer-options" role="group" aria-label={project.name + ' features'}>
        {project.features.map((item, index) => (
          <button key={item.label} type="button" aria-pressed={active === index} onClick={() => setActive(index)}>
            <span className="explorer-option-copy">
              <span className="explorer-label">0{index + 1} / {item.label}</span>
              <strong>{item.title}</strong>
            </span>
            <CircleDot size={14} aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className="explorer-detail" aria-live="polite" aria-atomic="true">
        <div key={feature.title} className="detail-enter">
          <strong>{feature.title}</strong>
          <p>{feature.detail}</p>
        </div>
      </div>
    </div>
  )
}

export function Projects() {
  return (
    <section id="work" className="projects-section" aria-labelledby="projects-title">
      <Container className="projects-container">
        <div className="projects-intro-layout" data-reveal="">
          <div>
            <p className="eyebrow projects-label"><span aria-hidden="true">03</span> / Selected projects</p>
            <h2 id="projects-title">Selected projects and engineering work.</h2>
          </div>
          <p className="projects-intro">Explore the applications and systems I’ve been building, from student commerce to applied AI and systems programming.</p>
        </div>

        <div className="featured-projects">
          {featured.map((project, index) => (
            <article key={project.name} className="featured-project" data-reveal="" aria-labelledby={'featured-' + index}>
              <div className="featured-copy">
                <p className="project-kicker">Featured 0{index + 1} <span>{project.status}</span></p>
                <h3 id={'featured-' + index}>{project.name}</h3>
                <p className="project-type">{project.type}</p>
                <p className="featured-description">{project.description}</p>
                <ul className="project-highlights">
                  {project.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
                </ul>
                {project.note && <p className="project-note">{project.note}</p>}
                <ul className="project-tech" aria-label={project.name + ' technologies'}>
                  {project.technologies.map(technology => <li key={technology}>{technology}</li>)}
                </ul>
              </div>
              <FeatureExplorer project={project} />
            </article>
          ))}
        </div>

        <div className="additional-projects">
          <div className="additional-heading" data-reveal="">
            <div>
              <p className="eyebrow">Additional work</p>
              <h3>Systems programming</h3>
            </div>
            <p>Early implementation work and technical exploration.</p>
          </div>
          <article className="compact-project" data-reveal="">
            <p className="project-kicker">Project 03 <span>Initial implementation</span></p>
            <h4>ProxyGuard</h4>
            <p className="project-type">Multithreaded HTTP forward proxy</p>
            <p className="featured-description">An initial implementation of a multithreaded HTTP forward proxy.</p>
            <ul className="project-highlights">
              <li>HTTP forward proxy implementation</li>
              <li>Multithreaded request handling</li>
              <li>Concurrent connection handling</li>
            </ul>
            <ul className="project-tech" aria-label="ProxyGuard technologies">
              {['C', 'POSIX Threads', 'Networking'].map(technology => <li key={technology}>{technology}</li>)}
            </ul>
          </article>
        </div>
      </Container>
    </section>
  )
}
