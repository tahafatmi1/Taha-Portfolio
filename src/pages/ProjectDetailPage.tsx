import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ExternalLink, Maximize2 } from 'lucide-react'
import { ProjectGalleryModal } from '../components/ProjectGalleryModal'
import { ResponsiveImage } from '../components/ResponsiveImage'
import { projects, type Project } from '../data/projects'
import { AppLink, projectSlug } from '../router'

type ProjectDetailPageProps = {
  project: Project
}

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
}

export function ProjectDetailPage({ project }: ProjectDetailPageProps) {
  const [galleryOpen, setGalleryOpen] = useState(false)
  const [activeImage, setActiveImage] = useState(0)
  const gallery = project.galleryImages ?? project.images ?? (project.image ? [project.image] : [])
  const heroImage = project.image ?? project.images?.[0] ?? project.galleryImages?.[0]
  const hasVerifiedLiveSite = Boolean(project.liveUrl && (project.qaStatus === 'live' || project.qaStatus === 'preview'))
  const projectIndex = projects.findIndex((item) => item.title === project.title)
  const nextProject = projects[(projectIndex + 1) % projects.length]
  const details = project.caseStudy

  return (
    <div className="case-study-page">
      <section className="case-study-hero section-shell">
        <motion.div
          className="case-study-heading"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
        >
          <motion.div variants={reveal}>
            <AppLink to="/projects" className="case-study-back"><ArrowLeft size={15} /> ALL PROJECTS</AppLink>
          </motion.div>
          <motion.p variants={reveal} className="page-eyebrow">{project.category}</motion.p>
          <motion.h1 variants={reveal}>{project.title}</motion.h1>
          <motion.p variants={reveal} className="case-study-lede">{details?.headline ?? project.description}</motion.p>
          <motion.div variants={reveal} className="case-study-actions">
            {hasVerifiedLiveSite && (
              <a className="magnetic-button" href={project.liveUrl} target="_blank" rel="noreferrer">
                VISIT LIVE PROJECT <ExternalLink size={16} />
              </a>
            )}
            {project.githubUrl && (
              <a className="case-study-contact" href={project.githubUrl} target="_blank" rel="noreferrer">
                VIEW CODE <ExternalLink size={16} />
              </a>
            )}
            <AppLink to="/contact" className="case-study-contact">BUILD SOMETHING TOGETHER <ArrowRight size={16} /></AppLink>
          </motion.div>
        </motion.div>

        <motion.aside className="case-study-meta" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.28 }}>
          <div><span>Discipline</span><strong>{project.category}</strong></div>
          <div><span>Capabilities</span><strong>{project.technologies.slice(0, 3).join(' / ')}</strong></div>
          <div><span>Delivery</span><strong>{project.qaStatus === 'live' && hasVerifiedLiveSite ? 'Production website' : project.qaStatus === 'preview' ? 'Live preview' : project.qaStatus === 'deployment-issue' ? 'Archived preview' : 'Product concept'}</strong></div>
        </motion.aside>
      </section>

      <section className="case-study-showcase section-shell">
        {heroImage ? (
          <button
            type="button"
            className="case-study-image-button"
            onClick={() => setGalleryOpen(true)}
            aria-label={`Open ${project.title} screenshot gallery`}
          >
            <ResponsiveImage image={heroImage} alt={`${project.title} interface preview`} loading="eager" decoding="async" />
            <span><Maximize2 size={16} /> EXPLORE FULL GALLERY</span>
          </button>
        ) : (
          <div className={`case-study-concept case-study-concept-${project.visual ?? 'default'}`}>
            <span>CONCEPT / SYSTEM DESIGN</span>
            <strong>{project.title}</strong>
            <p>{project.description}</p>
          </div>
        )}
      </section>

      {project.video && (
        <section className="case-study-video section-shell" aria-label={`${project.title} walkthrough video`}>
          <p className="page-eyebrow">Walkthrough</p>
          <video
            src={project.video}
            poster={heroImage?.src}
            controls
            muted
            loop
            playsInline
            preload="none"
            aria-label={`Scroll-through walkthrough of ${project.title}`}
          />
        </section>
      )}

      <section className="case-study-body section-shell">
        <motion.div className="case-study-intro" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
          <motion.p variants={reveal} className="page-eyebrow">Project overview</motion.p>
          <motion.h2 variants={reveal}>Built around the business problem, not a template.</motion.h2>
          <motion.p variants={reveal}>{project.description}</motion.p>
        </motion.div>

        <div className="case-study-story-grid">
          <motion.article initial={reveal.hidden} whileInView={reveal.visible} viewport={{ once: true, amount: 0.25 }}>
            <span>01 / Challenge</span>
            <h3>Clarify the real constraint.</h3>
            <p>{details?.challenge ?? 'The project needed a clearer digital experience that could connect business goals with a fast, intuitive customer journey.'}</p>
          </motion.article>
          <motion.article initial={reveal.hidden} whileInView={reveal.visible} viewport={{ once: true, amount: 0.25 }} transition={{ delay: 0.08 }}>
            <span>02 / Solution</span>
            <h3>Design the right system.</h3>
            <p>{details?.solution ?? 'I translated the requirements into a maintainable interface and implementation with deliberate information architecture and responsive behavior.'}</p>
          </motion.article>
          <motion.article className="case-study-impact" initial={reveal.hidden} whileInView={reveal.visible} viewport={{ once: true, amount: 0.25 }}>
            <span>03 / Impact</span>
            <h3>Make every interaction useful.</h3>
            <p>{details?.impact ?? 'The result is a stronger, more credible digital product that helps people understand the offer and take the next step with confidence.'}</p>
          </motion.article>
        </div>

        <div className="case-study-deliverables">
          <div>
            <p className="page-eyebrow">Selected capabilities</p>
            <h2>What the build demonstrates.</h2>
          </div>
          <ul>
            {(details?.highlights ?? project.technologies).map((highlight) => <li key={highlight}><span />{highlight}</li>)}
          </ul>
        </div>

        <div className="case-study-stack">
          <span>Technology stack</span>
          <div>{project.technologies.map((technology) => <strong key={technology}>{technology}</strong>)}</div>
        </div>
      </section>

      <section className="next-project section-shell">
        <p>NEXT CASE STUDY</p>
        <AppLink to={`/projects/${projectSlug(nextProject.title)}`}>
          <span>{nextProject.category}</span>
          <strong>{nextProject.title}</strong>
          <ArrowRight />
        </AppLink>
      </section>

      {galleryOpen && gallery.length > 0 && (
        <ProjectGalleryModal
          projectTitle={project.title}
          images={gallery}
          activeIndex={activeImage}
          onIndexChange={setActiveImage}
          onClose={() => setGalleryOpen(false)}
        />
      )}
    </div>
  )
}
