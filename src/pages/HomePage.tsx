import { motion } from 'framer-motion'
import { ArrowRight, Braces, Gauge, Layers3, Workflow } from 'lucide-react'
import { Certifications } from '../components/Certifications'
import { Hero } from '../components/Hero'
import { Projects } from '../components/Projects'
import { Testimonial } from '../components/Testimonial'
import { projects } from '../data/projects'
import { AppLink } from '../router'
import './pages.css'

const capabilities = [
  {
    icon: Layers3,
    index: '01',
    title: 'Custom platforms, not template compromises',
    copy: 'Booking systems, member dashboards, commerce and operational tools designed around the way your business actually works.',
  },
  {
    icon: Gauge,
    index: '02',
    title: 'Fast experiences that earn attention',
    copy: 'Responsive interfaces, lean media and deliberate performance choices that keep users moving instead of waiting.',
  },
  {
    icon: Workflow,
    index: '03',
    title: 'Automation behind the polished interface',
    copy: 'Payments, APIs, CRM workflows, transactional emails and data flows connected into one maintainable system.',
  },
]

export function HomePage() {
  return (
    <div className="route-page home-page">
      <Hero />

      <section className="home-proof section-shell" aria-label="Development specialties">
        <p>Senior-minded execution across</p>
        <div>
          <span>Custom WordPress</span>
          <span>React &amp; TypeScript</span>
          <span>WooCommerce</span>
          <span>Stripe &amp; APIs</span>
          <span>AI &amp; Automation</span>
        </div>
      </section>

      <Certifications />

      <section className="home-intro section-shell">
        <motion.div className="home-intro-heading" initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }}>
          <span className="editorial-index">01 / ENGINEERING APPROACH</span>
          <h2>Complex under the hood.<br /><em>Effortless</em> on the screen.</h2>
        </motion.div>
        <motion.div className="home-intro-copy" initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ delay: 0.08 }}>
          <Braces aria-hidden="true" />
          <p>I help businesses move beyond generic websites. Strategy, interface design and production code come together in digital products that are useful, scalable and built to perform in the real world.</p>
          <AppLink to="/about">HOW I WORK <ArrowRight /></AppLink>
        </motion.div>
      </section>

      <section className="home-capabilities section-shell">
        {capabilities.map(({ icon: Icon, index, title, copy }, itemIndex) => (
          <motion.article key={title} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ delay: itemIndex * 0.08 }}>
            <div><Icon aria-hidden="true" /><span>{index}</span></div>
            <h3>{title}</h3>
            <p>{copy}</p>
          </motion.article>
        ))}
      </section>

      <section className="home-selected home-selected-heading section-shell" id="projects">
        <div className="home-section-header">
          <div>
            <span className="editorial-index">02 / SELECTED WORK</span>
            <h2>Websites built to perform in the real world.</h2>
          </div>
          <AppLink to="/projects">EXPLORE ALL PROJECTS <ArrowRight /></AppLink>
        </div>
      </section>

      <Projects items={projects.slice(0, 3)} showHeading={false} marqueeAfterIndex={2} compact />

      <Testimonial />

      <section className="page-cta section-shell">
        <div>
          <span className="editorial-index">AVAILABLE FOR SELECT PROJECTS</span>
          <h2>Need a developer who can own the outcome?</h2>
        </div>
        <AppLink to="/contact">START A CONVERSATION <ArrowRight /></AppLink>
      </section>
    </div>
  )
}
