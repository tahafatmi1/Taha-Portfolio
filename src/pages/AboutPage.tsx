import { motion } from 'framer-motion'
import { ArrowRight, Code2, Compass, ShieldCheck, Sparkles } from 'lucide-react'
import { About } from '../components/About'
import { PageHero } from '../components/PageHero'
import { AppLink } from '../router'
import './pages.css'

const principles = [
  { icon: Compass, title: 'Start with the real problem', copy: 'I translate goals, constraints and user needs into a clear technical direction before code becomes expensive.' },
  { icon: Code2, title: 'Engineer for change', copy: 'Clean structure, reusable components and documented decisions keep the product easier to extend after launch.' },
  { icon: Sparkles, title: 'Make complexity feel simple', copy: 'Thoughtful hierarchy, readable interfaces and focused interactions help people act with confidence.' },
  { icon: ShieldCheck, title: 'Finish with accountability', copy: 'I test the details, surface tradeoffs early and stay focused on the outcome the business actually needs.' },
]

export function AboutPage() {
  return (
    <div className="route-page">
      <PageHero
        index="01"
        eyebrow="ABOUT / BUILDER'S MINDSET"
        title={<>Engineering with <em>purpose.</em></>}
        description="I am a web developer who works across product thinking, interface design and full-stack implementation - the overlap where ambitious ideas become dependable digital products."
        highlights={['Karachi, Pakistan', '3+ years building', 'Web + AI + data']}
        actions={<AppLink to="/contact" className="page-text-link">WORK WITH ME <ArrowRight /></AppLink>}
      />

      <About />

      <section className="page-editorial section-shell">
        <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }}>
          <span className="editorial-index">THE SHORT VERSION</span>
          <h2>I do not just assemble pages. I solve product and business problems with code.</h2>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ delay: 0.08 }}>
          <p>My work spans custom WordPress plugins, React applications, WooCommerce stores, payment integrations, dashboards and workflow automation. That range helps me see the system around the interface - not only the pixels a visitor can see.</p>
          <p>I am comfortable moving from a business conversation to data models, API decisions, responsive UI and launch QA. The result is a more joined-up build and fewer costly gaps between strategy, design and development.</p>
        </motion.div>
      </section>

      <section className="principles-section section-shell">
        <div className="home-section-header">
          <div>
            <span className="editorial-index">WORKING PRINCIPLES</span>
            <h2>How I approach the work.</h2>
          </div>
        </div>
        <div className="principles-grid">
          {principles.map(({ icon: Icon, title, copy }, index) => (
            <motion.article key={title} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ delay: index * 0.07 }}>
              <Icon aria-hidden="true" />
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="page-cta section-shell">
        <div><span className="editorial-index">NEXT</span><h2>See the systems behind the claims.</h2></div>
        <AppLink to="/projects">VIEW CASE STUDIES <ArrowRight /></AppLink>
      </section>
    </div>
  )
}
