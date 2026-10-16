import { projects, type Project } from '../data/projects'
import { ProjectCard } from './ProjectCard'
import { ProjectMarquee } from './ProjectMarquee'
import { SectionHeading } from './ui'

type ProjectsProps = {
  items?: Project[]
  showHeading?: boolean
  showMarquee?: boolean
  marqueeAfterIndex?: number
  eyebrow?: string
  title?: string
  copy?: string
  compact?: boolean
}

export function Projects({
  items = projects,
  showHeading = true,
  showMarquee = true,
  marqueeAfterIndex = 3,
  eyebrow = 'Selected projects',
  title = 'FEATURED WORK',
  copy = 'Custom WordPress platforms, React applications and conversion-focused websites engineered for real businesses.',
  compact = false,
}: ProjectsProps) {
  return (
    <section id="projects" className={`content-section section-shell projects ${compact ? 'projects-compact' : ''}`}>
      {showHeading && <SectionHeading eyebrow={eyebrow} title={title} copy={copy} />}
      <div className="project-grid">
        {items.map((project, index) => (
          <div className="project-grid-item" key={project.title}>
            <ProjectCard project={project} index={index} />
            {showMarquee && index === marqueeAfterIndex && <ProjectMarquee />}
          </div>
        ))}
      </div>
      {!compact && <p className="asset-note project-url-note">Website addresses shown here are the latest available links. Some projects may move from temporary subdomains to their final main domains.</p>}
    </section>
  )
}
