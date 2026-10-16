import { projectGalleryImage, projectImage, type ResponsiveImageAsset } from './imageAssets'

export type Project = {
  title: string
  category: string
  technologies: string[]
  description: string
  liveUrl?: string
  githubUrl?: string
  image?: ResponsiveImageAsset
  images?: ResponsiveImageAsset[]
  galleryImages?: ResponsiveImageAsset[]
  visual?: 'crm' | 'chatbot' | 'claims' | 'analytics'
  qaStatus?: 'live' | 'deployment-issue'
  qaLabel?: string
  caseStudy?: {
    headline: string
    challenge: string
    solution: string
    impact: string
    highlights: string[]
  }
}

const pinnedProject: Project = {
  title: 'Uptown Dance & Fitness Booking Platform',
  category: 'Custom WordPress Platform',
  technologies: ['Custom WordPress Plugin', 'PHP & MySQL', 'JavaScript & AJAX', 'Stripe API', 'Booking Logic', 'Email Automation'],
  description:
    'A custom WordPress booking platform for a Chicago dance and fitness studio, combining class scheduling, membership rules, capacity and waitlist management, attendance, Stripe subscriptions, billing and automated member emails in one scalable system.',
  liveUrl: 'https://cloneuptown.cwdezigns.com/',
  images: [
    projectImage('uptown-dance-mockup'),
    projectImage('uptown-admin-dashboard'),
    projectImage('uptown-member-dashboard'),
  ],
  galleryImages: [
    projectGalleryImage('uptown-dance-homepage', 1600, 10169),
    projectGalleryImage('uptown-admin-dashboard', 1592, 759),
    projectGalleryImage('uptown-member-dashboard', 1600, 2752),
  ],
  qaStatus: 'live',
  qaLabel: 'Live platform',
  caseStudy: {
    headline: 'A complete studio operating system, built directly inside WordPress.',
    challenge: 'The business needed to replace disconnected booking tools with one dependable platform that respected real membership rules, weekly limits, credits, class capacities and waitlists.',
    solution: 'I designed and developed a custom WordPress plugin with customer and admin dashboards, Stripe subscriptions, webhook-driven account updates, attendance workflows and transactional email automation.',
    impact: 'Bookings, payments, member data and day-to-day class operations now live in one tailored system, reducing platform friction while giving the team direct control over its workflow.',
    highlights: ['Stripe Checkout and recurring billing', 'Membership-aware booking restrictions', 'Capacity, waitlist and attendance management', 'Admin and member dashboards', 'Automated email workflows', 'CRM and Zapier integration readiness'],
  },
}

export const projects: Project[] = [
  pinnedProject,
  {
    title: 'Eurobahn Collision Center',
    category: 'Featured Website',
    technologies: ['Responsive Design', 'Lead Generation', 'Service Website'],
    description: 'A conversion-focused collision repair website built to generate qualified local leads for auto body repair, insurance assistance, emergency towing and online estimate requests.',
    liveUrl: 'https://eurobahncollisioninc.com/',
    image: projectImage('eurobahn-collision-mockup'),
    galleryImages: [projectGalleryImage('eurobahn-collision-center', 1600, 14648)],
    qaStatus: 'live',
    qaLabel: 'Live website',
    caseStudy: {
      headline: 'Turning urgent repair searches into clear, confident customer action.',
      challenge: 'Collision customers arrive stressed and need immediate proof of expertise, insurance support and a fast route to an estimate.',
      solution: 'The website organizes high-intent services around trust signals, clear calls to action and location-relevant repair content while keeping the experience fast and easy to scan.',
      impact: 'A stronger digital storefront now communicates credibility quickly and guides visitors toward calls, estimates and service enquiries.',
      highlights: ['Local lead-generation structure', 'Service-focused information architecture', 'Insurance and towing pathways', 'Mobile-first calls to action', 'Performance-conscious media'],
    },
  },
  {
    title: 'Global Partnerships Forum',
    category: 'Featured Website',
    technologies: ['WordPress', 'Elementor', 'Responsive Design'],
    description:
      'A multi-page nonprofit website for the Global Partnerships Forum, presenting international initiatives, thought leadership, strategic partnerships and mission-driven engagement.',
    liveUrl: 'https://gpf.cwdezigns.website/',
    images: [
      projectImage('gpf-homepage'),
      projectImage('gpf-vision-for-the-future'),
      projectImage('gpf-about-us'),
    ],
    galleryImages: [
      projectGalleryImage('gpf-homepage', 1600, 7346),
      projectGalleryImage('gpf-vision-for-the-future', 1600, 9930),
      projectGalleryImage('gpf-about-us', 1600, 6912),
    ],
    qaStatus: 'live',
    qaLabel: 'Live website',
    caseStudy: {
      headline: 'A credible digital home for global dialogue and partnership building.',
      challenge: 'The organization needed to communicate a broad international mission without losing clarity across initiatives, leadership, impact and engagement paths.',
      solution: 'I created a structured multi-page WordPress experience with a restrained visual system, clear content hierarchy and modular sections for programs, partners and thought leadership.',
      impact: 'Visitors can understand the organization faster, explore its work with confidence and reach relevant engagement opportunities from any device.',
      highlights: ['Mission-led content architecture', 'Reusable Elementor sections', 'Leadership and initiative storytelling', 'Responsive multi-page design', 'Clear engagement pathways'],
    },
  },
  {
    title: 'Contour Cabinets RTA',
    category: 'Featured E-commerce Website',
    technologies: ['WordPress', 'WooCommerce', 'Elementor'],
    description:
      'A WooCommerce store for ready-to-assemble kitchen cabinets, with detailed product categories, filtering, cabinet variations, nationwide shipping content and consultation-focused conversion paths.',
    liveUrl: 'https://contourcabinetsrta.com/',
    images: [
      projectImage('contour-cabinets-mockup'),
      projectImage('contour-cabinets-shop'),
    ],
    galleryImages: [
      projectGalleryImage('contour-cabinets-homepage', 1600, 8436),
      projectGalleryImage('contour-cabinets-shop', 1600, 2987),
    ],
    qaStatus: 'live',
    qaLabel: 'Live e-commerce',
    caseStudy: {
      headline: 'A large cabinet catalog made easier to explore, compare and purchase.',
      challenge: 'The product catalog contains many cabinet types, dimensions, finishes and variations, so customers needed a shopping experience that reduced complexity without hiding detail.',
      solution: 'I built a WooCommerce storefront with category-led discovery, filtering, variation-aware products, product carousels and consultation content designed around the customer journey.',
      impact: 'The resulting store supports both self-directed buyers and customers who need design guidance, creating more useful routes from discovery to purchase.',
      highlights: ['WooCommerce catalog architecture', 'Product filtering and variations', 'Category-led navigation', 'Consultation conversion paths', 'Responsive product discovery'],
    },
  },
  {
    title: 'Zion Construction',
    category: 'Featured Website',
    technologies: ['WordPress', 'Elementor', 'Responsive Design'],
    description:
      'A bold general contractor website presenting custom home building and ADU construction services through project credibility, testimonials, FAQs and quote-generation funnels.',
    liveUrl: 'https://zionconstruction.cwdezigns.com/',
    image: projectImage('zion-construction-homepage'),
    galleryImages: [projectGalleryImage('zion-construction-homepage', 1600, 8821)],
    qaStatus: 'deployment-issue',
    qaLabel: 'Preview deployment',
    caseStudy: {
      headline: 'A confident construction brand built to earn trust before the first call.',
      challenge: 'The company needed to present custom-home and ADU expertise with enough authority to convert high-consideration visitors into qualified enquiries.',
      solution: 'I combined bold art direction, service education, proof points, testimonials, FAQs and repeated quote pathways into a focused contractor website.',
      impact: 'The design positions the company as an experienced building partner and gives homeowners a clear journey from initial interest to project enquiry.',
      highlights: ['Custom home and ADU positioning', 'Quote-generation funnels', 'Trust and proof sections', 'FAQ-driven objection handling', 'Responsive contractor experience'],
    },
  },
  {
    title: 'JS Garden Works LLC',
    category: 'Featured Website',
    technologies: ['WordPress', 'Elementor', 'Responsive Design'],
    description:
      'A local landscaping and garden care website showcasing landscape design, drought-tolerant solutions, maintenance services, customer testimonials and free-estimate lead generation.',
    liveUrl: 'https://jsgardenworksllc.com/',
    image: projectImage('js-garden-works-mockup'),
    galleryImages: [projectGalleryImage('js-garden-works-homepage', 1600, 8602)],
    qaStatus: 'live',
    qaLabel: 'Live website',
    caseStudy: {
      headline: 'A warm local-service website that makes landscape expertise tangible.',
      challenge: 'The landscaping company needed to show the breadth of its services while retaining the personal, established feel of a locally owned business.',
      solution: 'I developed a visual WordPress experience using real project imagery, service education, process steps, testimonials and prominent phone and estimate actions.',
      impact: 'The website now connects craftsmanship with credibility and gives homeowners multiple low-friction ways to request help.',
      highlights: ['Local landscaping SEO content', 'Service and process storytelling', 'Project-led visual design', 'Customer trust sections', 'Estimate and phone conversion paths'],
    },
  },
  {
    title: '5 Collision Guys Tampa',
    category: 'Featured Website',
    technologies: ['WordPress', 'Elementor', 'Lead Generation'],
    description:
      'A high-impact Tampa auto body repair website featuring collision repair, paint matching, dent removal, trust signals, customer reviews, FAQs and conversion-focused contact pathways.',
    liveUrl: 'https://5collisionguystampa.co/',
    image: projectImage('5-collision-guys-mockup'),
    galleryImages: [projectGalleryImage('5-collision-guys-tampa-homepage', 1600, 8124)],
    qaStatus: 'live',
    qaLabel: 'Live website',
    caseStudy: {
      headline: 'A high-energy automotive website engineered around local search intent.',
      challenge: 'The shop needed to stand out in a competitive Tampa market while explaining technical repair services in language customers could act on.',
      solution: 'I created a modern service experience covering collision repair, paint matching, dents, frame work and diagnostics, supported by reviews, FAQs and repeated contact prompts.',
      impact: 'The site communicates specialist capability at a glance and turns service research into direct calls and enquiries.',
      highlights: ['Tampa-focused service content', 'Strong automotive art direction', 'Service-card information architecture', 'Reviews and FAQ trust signals', 'High-visibility contact pathways'],
    },
  },
  {
    title: 'AI Chatbot Assistant',
    category: 'AI & Automation',
    technologies: ['Python', 'OpenAI', 'LangChain'],
    description: 'Custom AI chatbot for customer support and automation.',
    visual: 'chatbot',
    caseStudy: {
      headline: 'An intelligent support concept designed around useful, grounded answers.',
      challenge: 'Customer-support teams need faster response handling without losing context, tone or a clear path to human escalation.',
      solution: 'The concept combines conversational UI, retrieval-aware responses and workflow automation into a support assistant designed for practical business use.',
      impact: 'A reusable foundation for reducing repetitive support work while improving response consistency.',
      highlights: ['Conversational interface', 'Retrieval-ready architecture', 'Workflow automation', 'Human escalation design'],
    },
  },
  {
    title: 'Crash Claim Website',
    category: 'Web Application',
    technologies: ['React', 'Vite', 'TrustedForm'],
    description: 'A responsive crash-claim lead generation web application with a streamlined submission journey, trust-focused content and TrustedForm integration readiness.',
    liveUrl: 'https://www.crash-claim.org/',
    image: projectImage('crash-claim-homepage'),
    galleryImages: [projectGalleryImage('crash-claim-homepage', 1600, 1100)],
    qaStatus: 'live',
    qaLabel: 'Live web app',
    caseStudy: {
      headline: 'A focused claim-submission journey built for speed, reassurance and clarity.',
      challenge: 'People submitting a crash claim need a simple process that feels trustworthy and does not add more friction to an already difficult moment.',
      solution: 'I built a responsive React experience with concise content, a guided submission path and integration readiness for compliant lead capture.',
      impact: 'Visitors receive a direct, mobile-friendly route from landing page to claim submission with fewer distractions.',
      highlights: ['React and Vite implementation', 'Streamlined claim journey', 'Responsive form experience', 'Trust-focused interface', 'TrustedForm readiness'],
    },
  },
  {
    title: 'SAP Analytics Cloud Dashboard',
    category: 'Data / SAP',
    technologies: ['SAP Analytics Cloud', 'Data Transformation', 'Dashboard Design'],
    description: "Analytics dashboard developed during Taha's SAP and analytics experience.",
    visual: 'analytics',
    caseStudy: {
      headline: 'Enterprise analytics translated into a clearer decision-making experience.',
      challenge: 'Planning and reporting workflows often contain dense business data that needs to remain accurate while becoming easier to interpret.',
      solution: 'The dashboard concept applies structured data transformation, KPI hierarchy and focused visual design within SAP Analytics Cloud.',
      impact: 'Decision-makers can move from raw information to priority insights with less cognitive overhead.',
      highlights: ['KPI hierarchy', 'Planning-oriented dashboard design', 'Data transformation', 'Enterprise reporting patterns'],
    },
  },
]
