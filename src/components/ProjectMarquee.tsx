import { Pause, Play } from 'lucide-react'
import { useState } from 'react'

const services = [
  'Custom WordPress Development',
  'React Web Applications',
  'Booking & Membership Systems',
  'WooCommerce Stores',
  'Conversion-Focused UX',
  'Technical SEO',
]

function MarqueeItems({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="project-marquee-group" aria-hidden={hidden || undefined}>
      {services.map((service) => (
        <span key={service}>{service}<i aria-hidden="true" /></span>
      ))}
    </div>
  )
}

export function ProjectMarquee() {
  const [paused, setPaused] = useState(false)

  return (
    <aside className={`project-marquee ${paused ? 'is-paused' : ''}`} aria-label="Web development services">
      <button
        type="button"
        className="project-marquee-toggle"
        onClick={() => setPaused((current) => !current)}
        aria-pressed={paused}
        aria-label={paused ? 'Play services marquee' : 'Pause services marquee'}
      >
        {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
        <span>{paused ? 'Play' : 'Pause'}</span>
      </button>
      <div className="project-marquee-track">
        <MarqueeItems />
        <MarqueeItems hidden />
      </div>
    </aside>
  )
}
