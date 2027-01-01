import { useState, type CSSProperties } from 'react'
import { Box, Database, PanelsTopLeft } from 'lucide-react'
import { revealOrder } from '../../motion/useScrollReveals'
import { Container } from '../layout/Container'
import { skillCategories, type SkillCategoryId, type SkillGroup } from './skillsData'
import './skills.css'

const pillars = [
  { title: 'Backend Engineering', icon: Database, description: 'APIs, application logic and relational data.', tags: ['Java', 'Spring Boot', 'PostgreSQL'] },
  { title: 'Frontend Development', icon: PanelsTopLeft, description: 'Interfaces and web experiences built with React.', tags: ['React', 'JavaScript', 'HTML', 'CSS'] },
  { title: 'Systems & Infrastructure', icon: Box, description: 'Networking, containers and the structure of software systems.', tags: ['C', 'Docker', 'System Design'] },
]

export function Skills() {
  const [group, setGroup] = useState<SkillGroup>('core')
  const [category, setCategory] = useState<SkillCategoryId | 'all'>('all')
  const [view, setView] = useState<'grid' | 'map'>('grid')
  const [selection, setSelection] = useState({ category: 'languages' as SkillCategoryId, name: 'Java' })
  const groupCategories = skillCategories.filter(item => group === 'core' || item.group === 'tools')
  const shown = groupCategories.filter(item => category === 'all' || item.id === category)
  const selectedCategory = skillCategories.find(item => item.id === selection.category)!
  const selectedSkill = selectedCategory.items.find(item => item.name === selection.name)!
  const SelectedIcon = selectedCategory.icon

  function chooseGroup(next: SkillGroup) {
    setGroup(next)
    setCategory('all')
    const first = skillCategories.find(item => item.group === next)!
    setSelection({ category: first.id, name: first.items[0].name })
  }

  function chooseCategory(next: SkillCategoryId | 'all') {
    setCategory(next)
    if (next !== 'all') {
      const first = skillCategories.find(item => item.id === next)!
      setSelection({ category: first.id, name: first.items[0].name })
    }
  }

  return (
    <section id="skills" className="skills-section" aria-labelledby="skills-title">
      <Container className="skills-container">
        <div className="skills-intro-layout" data-reveal="">
          <div className="skills-heading">
            <p className="eyebrow skills-label"><span aria-hidden="true">02</span> / Expertise &amp; technical stack</p>
            <h2 id="skills-title">Engineering interests and the tools behind them.</h2>
          </div>
          <div className="skills-controls">
            <div className="skills-segment" role="group" aria-label="Skill collection">
              <button type="button" aria-pressed={group === 'core'} onClick={() => chooseGroup('core')}>Core stack</button>
              <button type="button" aria-pressed={group === 'tools'} onClick={() => chooseGroup('tools')}>Tools &amp; interests</button>
            </div>
            <div className="skills-segment" role="group" aria-label="Skills presentation">
              <button type="button" aria-pressed={view === 'grid'} onClick={() => setView('grid')}>Stack grid</button>
              <button type="button" aria-pressed={view === 'map'} onClick={() => setView('map')}>3D map</button>
            </div>
          </div>
        </div>

        <div className="skills-pillars">
          {pillars.map(({ title, icon: Icon, description, tags }, index) => (
            <article className="skills-pillar" key={title} data-reveal="" style={revealOrder(index)}>
              <div className="skills-pillar-top"><span>0{index + 1}</span><span className="skills-pillar-icon"><Icon size={19} aria-hidden="true" /></span></div>
              <h3>{title}</h3>
              <p>{description}</p>
              <ul className="skills-pillar-tags">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
            </article>
          ))}
        </div>

        <div className="skills-library">
          <div className="skills-category-filters" role="group" aria-label="Filter skill categories">
            <button type="button" aria-pressed={category === 'all'} onClick={() => chooseCategory('all')}>All categories</button>
            {groupCategories.map(item => (
              <button type="button" key={item.id} aria-pressed={category === item.id} onClick={() => chooseCategory(item.id)}>
                <span>{String(skillCategories.indexOf(item) + 1).padStart(2, '0')} · </span>{item.title}
              </button>
            ))}
          </div>

          <div className="skill-detail" aria-live="polite" aria-atomic="true">
            <span className="skill-detail-icon"><SelectedIcon size={17} aria-hidden="true" /></span>
            <strong>{selectedSkill.name}</strong>
            <span className="skill-detail-category">{selectedCategory.title}</span>
            <p key={selectedSkill.name} className="detail-enter">{selectedSkill.detail}</p>
          </div>

          {view === 'map' && (
            <div className="skills-map" aria-label="Spatial category map" role="group">
              {groupCategories.map((item, index) => (
                <button type="button" key={item.id} style={{ '--depth': `${index * 12}px` } as CSSProperties}
                  aria-pressed={selectedCategory.id === item.id}
                  onClick={() => { setCategory(item.id); setSelection({ category: item.id, name: item.items[0].name }) }}>
                  <item.icon size={18} aria-hidden="true" /> {item.title}
                </button>
              ))}
            </div>
          )}

          <div className="skills-panels">
            {shown.map(item => {
              const Icon = item.icon
              return (
                <article className="skill-panel" key={item.id}>
                  <header className="skill-panel-header">
                    <span className="skill-panel-number">{String(skillCategories.indexOf(item) + 1).padStart(2, '0')}</span>
                    <h3>{item.title}</h3>
                    <span className="skill-panel-count" aria-label={item.items.length + ' items'}>{item.items.length}</span>
                  </header>
                  <div className="skill-panel-items">
                    {item.items.map(skill => (
                      <button type="button" key={skill.name}
                        aria-pressed={selection.category === item.id && selection.name === skill.name}
                        onClick={() => setSelection({ category: item.id, name: skill.name })}>
                        <Icon size={15} aria-hidden="true" /><span>{skill.name}</span>
                      </button>
                    ))}
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
