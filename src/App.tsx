import { useEffect, useRef, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Lenis from 'lenis'
import { Background } from './components/Background'
import { CustomCursor } from './components/CustomCursor'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { projects } from './data/projects'
import { useScrollProgress } from './hooks/useScrollProgress'
import { AboutPage } from './pages/AboutPage'
import { CertificationsPage } from './pages/CertificationsPage'
import { ContactPage } from './pages/ContactPage'
import { ExperiencePage } from './pages/ExperiencePage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { SkillsPage } from './pages/SkillsPage'
import { projectSlug, useRouter } from './router'

type RouteContent = {
  page: ReactNode
  title: string
  description: string
}

function resolveRoute(path: string): RouteContent {
  if (path === '/') {
    return {
      page: <HomePage />,
      title: 'Taha Fatmi - Portfolio',
      description: 'Portfolio of Taha Fatmi, a full-stack web developer building custom WordPress platforms, React applications, e-commerce experiences, payments and business automation.',
    }
  }

  if (path === '/about') {
    return {
      page: <AboutPage />,
      title: 'About Taha Fatmi - Full-Stack Developer & Product Builder',
      description: 'Learn how Taha Fatmi combines business thinking, interface design and engineering to build maintainable websites and web applications.',
    }
  }

  if (path === '/projects') {
    return {
      page: <ProjectsPage />,
      title: 'Web Development Case Studies - Taha Fatmi',
      description: 'Explore custom WordPress, WooCommerce, React, booking, payments, automation and lead-generation projects delivered by Taha Fatmi.',
    }
  }

  if (path.startsWith('/projects/')) {
    const encodedSlug = path.slice('/projects/'.length)
    let slug = ''
    try {
      slug = decodeURIComponent(encodedSlug)
    } catch {
      slug = ''
    }
    const project = projects.find((item) => projectSlug(item.title) === slug)
    if (project) {
      return {
        page: <ProjectDetailPage project={project} />,
        title: `${project.title} Case Study - Taha Fatmi`,
        description: project.caseStudy?.headline ?? project.description,
      }
    }
  }

  if (path === '/skills') {
    return {
      page: <SkillsPage />,
      title: 'Web Development Skills & Capabilities - Taha Fatmi',
      description: 'Full-stack development capabilities spanning WordPress, PHP, MySQL, React, JavaScript, WooCommerce, Stripe, APIs, automation and analytics.',
    }
  }

  if (path === '/certifications') {
    return {
      page: <CertificationsPage />,
      title: 'Professional Certifications - Taha Fatmi',
      description: 'Verified Google, SAP, Sololearn and HP LIFE credentials in artificial intelligence, analytics, planning and data science.',
    }
  }

  if (path === '/experience') {
    return {
      page: <ExperiencePage />,
      title: 'Professional Experience - Taha Fatmi',
      description: 'Professional web development, digital delivery, SAP analytics and business technology experience from Taha Fatmi.',
    }
  }

  if (path === '/contact') {
    return {
      page: <ContactPage />,
      title: 'Contact Taha Fatmi - Start a Web Project',
      description: 'Contact Taha Fatmi to discuss a custom WordPress platform, React application, e-commerce website, payment integration or business automation project.',
    }
  }

  return {
    page: <NotFoundPage />,
    title: 'Page Not Found - Taha Fatmi',
    description: 'The requested portfolio page could not be found. Explore Taha Fatmi’s projects, experience and web development capabilities.',
  }
}

export default function App() {
  const progress = useScrollProgress()
  const { path } = useRouter()
  const route = resolveRoute(path)
  const mainRef = useRef<HTMLElement>(null)
  const previousPathRef = useRef(path)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true })
    let frame = 0
    const raf = (time: number) => { lenis.raf(time); frame = requestAnimationFrame(raf) }
    frame = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(frame); lenis.destroy() }
  }, [])

  useEffect(() => {
    document.title = route.title
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]')
    const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]')
    const twitterTitle = document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]')
    const twitterDescription = document.querySelector<HTMLMetaElement>('meta[name="twitter:description"]')
    description?.setAttribute('content', route.description)
    ogTitle?.setAttribute('content', route.title)
    ogDescription?.setAttribute('content', route.description)
    twitterTitle?.setAttribute('content', route.title)
    twitterDescription?.setAttribute('content', route.description)

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = `${window.location.origin}${path}`
  }, [path, route.description, route.title])

  useEffect(() => {
    if (previousPathRef.current === path) return
    previousPathRef.current = path
    const frame = requestAnimationFrame(() => mainRef.current?.focus({ preventScroll: true }))
    return () => cancelAnimationFrame(frame)
  }, [path])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Background />
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />
      <Navbar />
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">{route.title}</div>
      <main id="main" ref={mainRef} tabIndex={-1} aria-label={route.title}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={path}
            className="route-transition"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            {route.page}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <CustomCursor />
    </>
  )
}
