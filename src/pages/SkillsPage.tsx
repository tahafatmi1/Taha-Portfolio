import { motion } from 'framer-motion'
import { ArrowRight, Blocks, Bug, GitPullRequest, Rocket } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { Skills } from '../components/Skills'
import { AppLink } from '../router'
import './pages.css'

const delivery = [
  { icon: Blocks, step: '01', title: 'Architecture', copy: 'Turn requirements into a sensible stack, data model and implementation plan.' },
  { icon: GitPullRequest, step: '02', title: 'Production build', copy: 'Develop clean, reusable interfaces and integrations with maintainability in mind.' },
  { icon: Bug, step: '03', title: 'Quality assurance', copy: 'Test responsive behavior, workflows, accessibility, content and edge cases.' },
  { icon: Rocket, step: '04', title: 'Launch and improve', copy: 'Deploy confidently, measure what matters and create a clear path for iteration.' },
]

export function SkillsPage() {
  return (
    <div className="route-page">
      <PageHero
        index="03"
        eyebrow="CAPABILITIES / FULL-STACK DELIVERY"
        title={<>The right tool for the <em>real problem.</em></>}
        description="Modern front-end engineering, pragmatic back-end development and business-aware integrations - brought together to ship complete, reliable experiences."
        highlights={['React & TypeScript', 'PHP & WordPress', 'APIs, data & AI']}
      />
      <Skills />

      <section className="delivery-section section-shell">
        <div className="home-section-header">
          <div><span className="editorial-index">FROM BRIEF TO RELEASE</span><h2>A disciplined delivery loop.</h2></div>
          <p>Strong execution is not a single clever moment. It is a repeatable process that keeps technical decisions connected to the user and the business.</p>
        </div>
        <div className="delivery-grid">
          {delivery.map(({ icon: Icon, step, title, copy }, index) => (
            <motion.article key={title} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ delay: index * 0.07 }}>
              <div><Icon aria-hidden="true" /><span>{step}</span></div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="page-cta section-shell">
        <div><span className="editorial-index">SEE IT IN PRACTICE</span><h2>Skills matter when they create outcomes.</h2></div>
        <AppLink to="/projects">EXPLORE THE WORK <ArrowRight /></AppLink>
      </section>
    </div>
  )
}
