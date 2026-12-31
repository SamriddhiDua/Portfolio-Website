import { Navigation } from './components/navigation/Navigation'
import { Hero } from './components/hero/Hero'
import { About } from './components/about/About'
import { Skills } from './components/skills/Skills'
import { Atmosphere } from './components/atmosphere/Atmosphere'

export default function App() {
  return (
    <div className="site-shell">
      <Atmosphere density="low" />
      <Navigation />
      <main>
        <Hero />
        <About />
        <Skills />
      </main>
    </div>
  )
}
