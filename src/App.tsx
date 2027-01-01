import { Navigation } from './components/navigation/Navigation'
import { Hero } from './components/hero/Hero'
import { About } from './components/about/About'
import { Skills } from './components/skills/Skills'
import { Projects } from './components/projects/Projects'
import { Experience } from './components/experience/Experience'
import { Contact, SiteFooter } from './components/contact/Contact'
import { Atmosphere } from './components/atmosphere/Atmosphere'
import { useScrollReveals } from './motion/useScrollReveals'

export default function App() {
  useScrollReveals()
  return (
    <div className="site-shell">
      <Atmosphere density="low" />
      <Navigation />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  )
}
