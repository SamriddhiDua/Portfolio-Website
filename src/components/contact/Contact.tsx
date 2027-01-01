import { ArrowDownToLine, ArrowUpRight, Mail } from 'lucide-react'
import { Container } from '../layout/Container'
import { contactDetails } from './contactDetails'
import { InquiryForm } from './InquiryForm'
import './contact.css'

const destinations = [
  { label: 'Email', value: contactDetails.email, kind: 'email' },
  { label: 'GitHub', value: contactDetails.github, kind: 'external' },
  { label: 'LinkedIn', value: contactDetails.linkedin, kind: 'external' },
  { label: 'Resume', value: contactDetails.resume, kind: 'resume' },
] as const

export function Contact() {
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <Container className="contact-container">
        <div className="contact-layout" data-reveal="">
          <div className="contact-information">
          <div className="contact-copy">
            <p className="eyebrow contact-label"><span aria-hidden="true">05</span> / Contact &amp; connect</p>
            <h2 id="contact-title">Have something <em>interesting</em> in mind?</h2>
            <p className="contact-intro">I’m always open to meaningful conversations, engineering opportunities and collaborations around software and technology.</p>
          </div>
          <div className="contact-directory">
            <p className="eyebrow contact-directory-label">Connect through</p>
            <ul>
              {destinations.map(({ label, value, kind }) => {
                const Icon = kind === 'email' ? Mail : kind === 'resume' ? ArrowDownToLine : ArrowUpRight
                const content = <><span>{label}</span><Icon size={19} strokeWidth={1.6} aria-hidden="true" /></>
                return (
                  <li key={label}>
                    {value ? (
                      <a
                        href={kind === 'email' ? 'mailto:' + value : value}
                        {...(kind === 'external' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        {...(kind === 'resume' ? { download: true } : {})}
                        className="contact-link"
                      >{content}</a>
                    ) : (
                      <div className="contact-link contact-unavailable">
                        <span>{label}</span><small>Not yet available</small>
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
          </div>
          <InquiryForm />
        </div>
      </Container>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container className="footer-inner">
        <p>© {new Date().getFullYear()} CS / ENG</p>
        <nav aria-label="Footer navigation">
          <a href="#home">Home</a>
          <a href="#work">Work</a>
          <a href="#journey">Journey</a>
          <a href="#contact">Contact</a>
        </nav>
        <p className="footer-detail">Built with React &amp; TypeScript</p>
      </Container>
    </footer>
  )
}
