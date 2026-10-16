import { ArrowLeft, SearchX } from 'lucide-react'
import { AppLink } from '../router'
import './pages.css'

export function NotFoundPage() {
  return (
    <div className="not-found-page section-shell">
      <div aria-hidden="true"><SearchX /></div>
      <span>404 / ROUTE NOT FOUND</span>
      <h1>This page slipped out of the build.</h1>
      <p>The link may be outdated, but the rest of the portfolio is exactly where it should be.</p>
      <AppLink to="/"><ArrowLeft /> RETURN HOME</AppLink>
    </div>
  )
}
