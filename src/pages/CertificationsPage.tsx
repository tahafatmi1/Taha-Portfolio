import { motion } from 'framer-motion'
import { ArrowRight, BadgeCheck, BookOpenCheck, BrainCircuit } from 'lucide-react'
import { Certifications } from '../components/Certifications'
import { PageHero } from '../components/PageHero'
import { AppLink } from '../router'
import './pages.css'

const learningPillars = [
  { icon: BrainCircuit, title: 'AI and data', copy: 'Applied foundations in AI-assisted analytics, data science and responsible workflows.' },
  { icon: BookOpenCheck, title: 'Enterprise analytics', copy: 'Structured learning across SAP Analytics Cloud, planning, Datasphere and Business Data Cloud.' },
  { icon: BadgeCheck, title: 'Modern development', copy: 'Continued study in front-end engineering, algorithms and practical problem solving.' },
]

export function CertificationsPage() {
  return (
    <div className="route-page">
      <PageHero
        index="04"
        eyebrow="CREDENTIALS / CONTINUOUS LEARNING"
        title={<>Curiosity with <em>receipts.</em></>}
        description="Verified learning across artificial intelligence, data analytics, SAP and modern web development - applied to the systems I build, not collected for decoration."
        highlights={['Google & Coursera', 'SAP Learning', 'Sololearn & HP LIFE']}
      />

      <section className="learning-pillars section-shell">
        {learningPillars.map(({ icon: Icon, title, copy }, index) => (
          <motion.article key={title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: index * 0.08 }}>
            <Icon aria-hidden="true" /><div><h2>{title}</h2><p>{copy}</p></div>
          </motion.article>
        ))}
      </section>

      <Certifications />

      <section className="page-cta section-shell">
        <div><span className="editorial-index">CAPABILITY IN CONTEXT</span><h2>See how the learning becomes working software.</h2></div>
        <AppLink to="/projects">VIEW PROJECTS <ArrowRight /></AppLink>
      </section>
    </div>
  )
}
