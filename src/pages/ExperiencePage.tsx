import { motion } from 'framer-motion'
import { ArrowRight, Building2, CheckCircle2, Users2 } from 'lucide-react'
import { Experience } from '../components/Experience'
import { PageHero } from '../components/PageHero'
import { AppLink } from '../router'
import './pages.css'

const experienceSignals = [
  { icon: Users2, value: '40+', label: 'client outcomes supported' },
  { icon: Building2, value: '4', label: 'professional environments' },
  { icon: CheckCircle2, value: '50+', label: 'projects completed' },
]

export function ExperiencePage() {
  return (
    <div className="route-page">
      <PageHero
        index="05"
        eyebrow="EXPERIENCE / PRACTICAL GROWTH"
        title={<>Experience shaped by <em>shipping.</em></>}
        description="Freelance ownership, agency delivery, enterprise exposure and data work have shaped a developer who can adapt quickly without losing sight of quality."
        highlights={['Client-facing delivery', 'Enterprise data exposure', 'Cross-functional problem solving']}
      />

      <section className="experience-signals section-shell" aria-label="Experience highlights">
        {experienceSignals.map(({ icon: Icon, value, label }, index) => (
          <motion.article key={label} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ delay: index * 0.08 }}>
            <Icon aria-hidden="true" /><strong>{value}</strong><span>{label}</span>
          </motion.article>
        ))}
      </section>

      <Experience />

      <section className="page-editorial experience-editorial section-shell">
        <div><span className="editorial-index">WHAT THAT EXPERIENCE ADDS UP TO</span><h2>Technical depth with commercial awareness.</h2></div>
        <div><p>I understand that software lives inside deadlines, budgets, teams and customer expectations. That context changes how I scope, communicate and make technical choices.</p><p>The goal is never code for its own sake. It is a dependable product that the business can operate, the user can understand and the next developer can maintain.</p></div>
      </section>

      <section className="page-cta section-shell">
        <div><span className="editorial-index">OPEN TO THE RIGHT CONVERSATION</span><h2>Looking for practical senior-minded execution?</h2></div>
        <AppLink to="/contact">LET'S TALK <ArrowRight /></AppLink>
      </section>
    </div>
  )
}
