import { Braces, Code2, Database, Layers3, Wrench } from 'lucide-react'

export const skillCategories = [
  {
    id: 'languages', title: 'Languages', group: 'core', icon: Code2,
    items: [
      { name: 'Java', detail: 'Used with Spring Boot in the MessMate prototype.' },
      { name: 'C', detail: 'Used for the initial ProxyGuard implementation.' },
      { name: 'JavaScript', detail: 'Used with React for the SAMAARO frontend.' },
      { name: 'SQL', detail: 'Relational queries and working with structured data.' },
    ],
  },
  {
    id: 'backend', title: 'Backend Engineering', group: 'core', icon: Database,
    items: [
      { name: 'Spring Boot', detail: 'Backend framework used in SAMAARO and MessMate.' },
      { name: 'REST APIs', detail: 'Interfaces for communication between application components.' },
      { name: 'PostgreSQL', detail: 'Relational database used in SAMAARO and MessMate.' },
    ],
  },
  {
    id: 'frontend', title: 'Frontend Development', group: 'core', icon: Braces,
    items: [
      { name: 'React', detail: 'Used to build the SAMAARO shopping interface.' },
      { name: 'HTML', detail: 'Defines the structure and semantics of web pages.' },
      { name: 'CSS', detail: 'Controls presentation and responsive web layouts.' },
    ],
  },
  {
    id: 'tools', title: 'Tools & Infrastructure', group: 'tools', icon: Wrench,
    items: [
      { name: 'Git', detail: 'Version control for tracking changes to source files.' },
      { name: 'GitHub', detail: 'Repository hosting and collaboration.' },
      { name: 'Docker', detail: 'Container tooling included in the SAMAARO stack.' },
    ],
  },
  {
    id: 'interests', title: 'Engineering Interests', group: 'tools', icon: Layers3,
    items: [
      { name: 'Backend Architecture', detail: 'An interest in how backend components fit together.' },
      { name: 'Applied AI', detail: 'Exploring practical AI integration through MessMate.' },
      { name: 'System Design', detail: 'An interest in how software systems are structured.' },
      { name: 'DevOps', detail: 'An interest in the tools and practices around software delivery.' },
    ],
  },
] as const

export type SkillCategory = (typeof skillCategories)[number]
export type SkillCategoryId = SkillCategory['id']
export type SkillGroup = SkillCategory['group']
