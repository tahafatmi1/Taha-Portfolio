/* eslint-disable react-refresh/only-export-components -- this small router intentionally colocates hooks and link components */
import { createContext, type AriaAttributes, type MouseEvent, type PropsWithChildren, useContext, useEffect, useMemo, useState } from 'react'

type RouterContextValue = {
  path: string
  navigate: (to: string) => void
}

const RouterContext = createContext<RouterContextValue | null>(null)

function normalizePath(pathname: string) {
  if (!pathname || pathname === '/') return '/'
  return `/${pathname.replace(/^\/+|\/+$/g, '')}`
}

export function RouterProvider({ children }: PropsWithChildren) {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname))

  useEffect(() => {
    const handlePopState = () => setPath(normalizePath(window.location.pathname))
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const value = useMemo<RouterContextValue>(() => ({
    path,
    navigate: (to) => {
      const nextPath = normalizePath(to)
      if (nextPath !== path) {
        window.history.pushState({}, '', nextPath)
        setPath(nextPath)
      }
      window.scrollTo({ top: 0, behavior: 'auto' })
    },
  }), [path])

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

export function useRouter() {
  const value = useContext(RouterContext)
  if (!value) throw new Error('useRouter must be used inside RouterProvider')
  return value
}

export function AppLink({ to, className, children, ariaLabel, ariaCurrent, onNavigate }: PropsWithChildren<{
  to: string
  className?: string
  ariaLabel?: string
  ariaCurrent?: AriaAttributes['aria-current']
  onNavigate?: () => void
}>) {
  const { navigate } = useRouter()
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    onNavigate?.()
    navigate(to)
  }

  return <a href={to} className={className} aria-label={ariaLabel} aria-current={ariaCurrent} onClick={handleClick}>{children}</a>
}

export function projectSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}
