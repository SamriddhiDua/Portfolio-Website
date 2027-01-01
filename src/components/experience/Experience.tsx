import { Container } from '../layout/Container'
import './experience.css'

type ExperienceEntry = {
  organization: string
  role: string
  period?: string
  description: string
  highlight?: { value: string; label: string }
}

const entries: ExperienceEntry[] = [
  {
    organization: 'Google Gemini Student Ambassador',
    role: 'Student Ambassador',
    period: 'May–September 2026',
    description: 'Represented Google’s Gemini ecosystem and conducted workshops reaching 100+ students.',
    highlight: { value: '100+', label: 'Students reached' },
  },
  {
    organization: 'DevFest Chandigarh (GDGC)',
    role: 'Organising Team',
    description: 'Part of the organising team for DevFest Chandigarh.',
  },
  {
    organization: 'GirlScript Summer of Code 2026',
    role: 'Open-source contributor programme participant',
    description: 'Participated in the open-source contributor programme.',
  },
  {
    organization: 'She Builds Club',
    role: 'Technical Member',
    description: 'Involved in the technical community and its activities.',
  },
  {
    organization: 'Fusion Club, CEC',
    role: 'Management Lead',
    description: 'Involved in club management and coordination.',
  },
]

export function Experience() {
  return (
    <section id="journey" className="experience-section" aria-labelledby="experience-title">
      <Container className="experience-container">
        <div className="experience-intro" data-reveal="">
          <div>
            <p className="eyebrow experience-label"><span aria-hidden="true">04</span> / Experience &amp; leadership</p>
            <h2 id="experience-title">Community, leadership and participation.</h2>
          </div>
          <p className="experience-summary">A record of the programmes, events and technical communities I’ve been involved in.</p>
        </div>

        <ol className="experience-list">
          {entries.map((entry, index) => (
            <li key={entry.organization} className="experience-item" data-reveal="">
              <span className="experience-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <article className="experience-row">
                <div className="experience-identity">
                  <p className="experience-role">{entry.role}</p>
                  <h3>{entry.organization}</h3>
                  <p className="experience-description">{entry.description}</p>
                </div>
                {(entry.period || entry.highlight) && (
                  <div className="experience-meta">
                    {entry.period && <p className="experience-period">{entry.period}</p>}
                    {entry.highlight && (
                      <p className="experience-highlight">
                        <strong>{entry.highlight.value}</strong>
                        <span>{entry.highlight.label}</span>
                      </p>
                    )}
                  </div>
                )}
              </article>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
