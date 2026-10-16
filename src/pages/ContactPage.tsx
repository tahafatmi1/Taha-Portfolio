import { Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { ContactInquiryForm } from '../components/ContactInquiryForm'
import { PageHero } from '../components/PageHero'
import { profile } from '../data/profile'
import './pages.css'

export function ContactPage() {
  return (
    <div className="route-page contact-page">
      <PageHero
        index="06"
        eyebrow="CONTACT / START A CONVERSATION"
        title={<>Bring the difficult brief. <em>Let's make it clear.</em></>}
        description="Whether you need a conversion-focused website, a custom business platform or an experienced development partner, send the context and I will help define the smartest next move."
        highlights={['Clear communication', 'Practical scoping', 'No-obligation first conversation']}
      />

      <section className="contact-page-layout section-shell">
        <aside className="contact-page-aside">
          <span className="editorial-index">DIRECT CHANNELS</span>
          <h2>Prefer to reach out directly?</h2>
          <p>Use whichever channel works best. Email is ideal for project briefs; LinkedIn works well for roles, partnerships and professional introductions.</p>
          <div className="contact-channel-list">
            <a href={profile.contactHref}><Mail /><span><small>Email</small>{profile.email}</span></a>
            <a href={profile.social.linkedin} target="_blank" rel="noreferrer"><Linkedin /><span><small>LinkedIn</small>Connect with Taha</span></a>
            <a href={profile.social.github} target="_blank" rel="noreferrer"><Github /><span><small>GitHub</small>Review the code</span></a>
            <div><MapPin /><span><small>Based in</small>{profile.location}</span></div>
          </div>
          <div className="response-note"><i /><span><strong>Currently available</strong> for selected freelance projects and development opportunities.</span></div>
        </aside>
        <ContactInquiryForm />
      </section>

      <section className="contact-expectations section-shell">
        <span className="editorial-index">WHAT HAPPENS NEXT</span>
        <ol>
          <li><span>01</span><div><h2>I review the context</h2><p>Your goals, users, constraints and existing setup come first.</p></div></li>
          <li><span>02</span><div><h2>You get a clear response</h2><p>I will reply with useful questions, likely scope and a realistic next step.</p></div></li>
          <li><span>03</span><div><h2>We decide if it fits</h2><p>No pressure. If the project is a strong match, we plan the build.</p></div></li>
        </ol>
      </section>
    </div>
  )
}
