import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Send, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { AppLink, useRouter } from '../router'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Work', to: '/projects' },
  { label: 'Skills', to: '/skills' },
  { label: 'Credentials', to: '/certifications' },
  { label: 'Experience', to: '/experience' },
  { label: 'Contact', to: '/contact' },
] as const

export function Navbar() {
  const { path } = useRouter()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [path])

  useEffect(() => {
    if (!open) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [open])

  const isActive = (to: string) => {
    if (to === '/') return path === '/'
    if (to === '/projects') return path === '/projects' || path.startsWith('/projects/')
    return path === to
  }

  return (
    <motion.header
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="nav-inner">
        <AppLink to="/" className="brand" ariaLabel="Taha Fatmi — home">
          <strong>TF<span>.</span></strong>
          <span className="brand-copy">TAHA FATMI<small>WEB DEVELOPER</small></span>
        </AppLink>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <AppLink
              key={item.to}
              to={item.to}
              className={isActive(item.to) ? 'active' : undefined}
              ariaCurrent={isActive(item.to) ? 'page' : undefined}
            >
              {item.label}
            </AppLink>
          ))}
        </nav>

        <AppLink to="/contact" className="nav-cta">
          Let&apos;s Talk <Send size={15} aria-hidden="true" />
        </AppLink>

        <button
          type="button"
          className="menu-button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            aria-label="Mobile navigation"
          >
            {navItems.map((item, index) => (
              <motion.div
                key={item.to}
                className="mobile-nav-item"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.035 }}
              >
                <AppLink
                  to={item.to}
                  className={isActive(item.to) ? 'active' : undefined}
                  ariaCurrent={isActive(item.to) ? 'page' : undefined}
                  onNavigate={() => setOpen(false)}
                >
                  {item.label}<span>0{index + 1}</span>
                </AppLink>
              </motion.div>
            ))}
            <motion.div
              className="mobile-nav-item"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: navItems.length * 0.035 }}
            >
              <AppLink to="/contact" className="mobile-talk-button" onNavigate={() => setOpen(false)}>
                LET&apos;S TALK <Send size={15} aria-hidden="true" />
              </AppLink>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
