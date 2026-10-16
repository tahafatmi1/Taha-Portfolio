import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { AppLink } from '../router'

const footerLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Selected work', to: '/projects' },
  { label: 'Skills', to: '/skills' },
  { label: 'Credentials', to: '/certifications' },
  { label: 'Experience', to: '/experience' },
  { label: 'Contact', to: '/contact' },
] as const

export function Footer() {
  return (
    <footer className="footer footer-modern section-shell">
      <div className="footer-main">
        <div className="footer-intro">
          <AppLink to="/" className="footer-brand" ariaLabel="Taha Fatmi — home">
            <span>TF.</span>
            <strong>{profile.name}</strong>
          </AppLink>
          <p>I build fast, thoughtful digital products that turn complex business workflows into clear customer experiences.</p>
          <AppLink to="/contact" className="footer-contact-cta">Start a project <span aria-hidden="true">↗</span></AppLink>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <p className="footer-heading">Explore</p>
          {footerLinks.map((item) => <AppLink key={item.to} to={item.to}>{item.label}</AppLink>)}
        </nav>

        <div className="footer-contact">
          <p className="footer-heading">Connect</p>
          <a className="footer-email" href={profile.contactHref}>{profile.email}</a>
          <p>{profile.location}</p>
          <p className="footer-availability"><span aria-hidden="true" />{profile.availability}</p>
          <div className="footer-socials">
            {profile.social.github && <a href={profile.social.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github aria-hidden="true" /></a>}
            {profile.social.linkedin && <a href={profile.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin aria-hidden="true" /></a>}
            <a href={profile.contactHref} aria-label={`Email ${profile.name}`}><Mail aria-hidden="true" /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copyright">© 2026 {profile.name}. All rights reserved.</p>
        <p className="footer-signature" aria-label="Built with React and lots of coffee.">
          <span>Built with</span>
          <strong>React</strong>
          <span>and lots of</span>
          <span className="coffee-accent">coffee.</span>
        </p>
        <button type="button" className="footer-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Back to top <ArrowUp aria-hidden="true" />
        </button>
      </div>
    </footer>
  )
}
