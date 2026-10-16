import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { ReactNode } from 'react'
import { useRef } from 'react'
import '../pages/pages.css'

type PageHeroProps = {
  eyebrow: string
  title: ReactNode
  description: string
  index: string
  highlights?: string[]
  actions?: ReactNode
}

export function PageHero({ eyebrow, title, description, index, highlights = [], actions }: PageHeroProps) {
  const heroRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const titleY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 72])
  const gridY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -44])

  return (
    <header ref={heroRef} className="page-hero section-shell">
      <motion.div className="page-hero-grid" style={{ y: gridY }} aria-hidden="true" />
      <div className="page-hero-rail" aria-hidden="true">
        <span>{index}</span>
        <i />
        <span>TAHA FATMI / PORTFOLIO</span>
      </div>
      <motion.div
        className="page-hero-content"
        initial="hidden"
        animate="visible"
        variants={{
          visible: { transition: { staggerChildren: reducedMotion ? 0 : 0.08, delayChildren: 0.08 } },
        }}
      >
        <motion.p className="page-hero-eyebrow" variants={reveal}>{eyebrow}</motion.p>
        <motion.h1 style={{ y: titleY }} variants={reveal}>{title}</motion.h1>
        <motion.div className="page-hero-lower" variants={reveal}>
          <p>{description}</p>
          {actions && <div className="page-hero-actions">{actions}</div>}
        </motion.div>
      </motion.div>
      {highlights.length > 0 && (
        <motion.ul
          className="page-hero-highlights"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reducedMotion ? 0 : 0.48, duration: 0.5 }}
        >
          {highlights.map((highlight) => <li key={highlight}><span />{highlight}</li>)}
        </motion.ul>
      )}
    </header>
  )
}

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1] as const } },
}
