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
  return (
    <aside className="project-marquee" aria-label="Web development services">
      <div className="project-marquee-track">
        <MarqueeItems />
        <MarqueeItems hidden />
      </div>
    </aside>
  )
}
