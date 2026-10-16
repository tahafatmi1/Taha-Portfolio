import { ArrowRight } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { Projects } from '../components/Projects'
import { AppLink } from '../router'
import './pages.css'

export function ProjectsPage() {
  return (
    <div className="route-page projects-page">
      <PageHero
        index="02"
        eyebrow="WORK / SELECTED CASE STUDIES"
        title={<>Good work, built to <em>last.</em></>}
        description="A selection of custom platforms, commerce experiences and high-conversion websites - each shaped around a real business challenge, not a generic template."
        highlights={['WordPress engineering', 'React applications', 'Commerce & automation']}
      />
      <div className="projects-context section-shell">
        <p>From custom booking logic and recurring payments to local-service websites and enterprise dashboards, the common thread is clear: useful technology, thoughtfully delivered.</p>
        <span>10 SELECTED BUILDS / MULTIPLE INDUSTRIES</span>
      </div>
      <Projects />
      <section className="page-cta section-shell">
        <div><span className="editorial-index">YOUR PROJECT COULD BE NEXT</span><h2>Have a complicated brief?</h2></div>
        <AppLink to="/contact">LET'S MAKE IT CLEAR <ArrowRight /></AppLink>
      </section>
    </div>
  )
}
