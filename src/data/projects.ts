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
  /** Short scroll-through walkthrough, served from /videos/<name>.webm */
  video?: string
  visual?: 'crm' | 'chatbot' | 'claims' | 'analytics'
  qaStatus?: 'live' | 'preview' | 'deployment-issue'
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
    title: 'Thomas Everette Jr., LLC',
    category: 'Website & Admin Dashboard',
    technologies: ['Next.js', 'TypeScript', 'Prisma', 'Role-based Admin', 'SEO Tooling'],
    description:
      'A marketing website and custom admin dashboard for a North Carolina real estate investment company, covering acquisitions, workforce housing, investor relations and an SEO-managed news and blog section.',
    liveUrl: 'https://thomaseverettejrllc.com',
    githubUrl: 'https://github.com/Catch-World-Designs/thomasllc-app',
    image: projectImage('thomas-everette-llc-mockup'),
    galleryImages: [projectGalleryImage('thomas-everette-llc-homepage', 1600, 10578)],
    video: '/videos/thomas-everette-llc.webm',
    qaStatus: 'live',
    qaLabel: 'Live website',
    caseStudy: {
      headline: 'An investor-grade brand site with a back office the team can run themselves.',
      challenge: 'The company needed to look credible to investors and property owners, and also needed a way for its team, including an SEO specialist, to publish content and handle inquiries without a developer.',
      solution: 'I built the public site and an admin dashboard with email login, admin approval of new users, an ADMIN role and a restricted EDITOR role, a blog editor with SEO checks and scheduling, and management of pages, projects, form submissions and notification recipients.',
      impact: 'The team can publish and schedule SEO-ready articles, review investor and property submissions, and manage users from one place.',
      highlights: ['Role-based admin with approval workflow', 'Blog editor with Google preview and SEO checklist', 'Scheduled publishing', 'Investor, property and newsletter forms', 'Per-article meta, canonical and Open Graph tags', 'Sitemap and robots handling'],
    },
  },
  {
    title: 'First Choice Floor Care',
    category: 'Website & Publishing Dashboard',
    technologies: ['Next.js', 'TypeScript', 'Rich-text Editor', 'GitHub-based CMS', 'SEO'],
    description:
      'A Next.js website for a South Florida floor cleaning and restoration company, with a custom blog publishing dashboard built for its SEO team: a rich visual editor, SEO checks and scheduled posts.',
    liveUrl: 'https://firstchoicefloorcare.com',
    image: projectImage('first-choice-floor-care-mockup'),
    galleryImages: [projectGalleryImage('first-choice-floor-care-homepage', 1600, 11722)],
    video: '/videos/first-choice-floor-care.webm',
    qaStatus: 'live',
    qaLabel: 'Live website',
    caseStudy: {
      headline: 'A local-service website with a publishing workflow built around the SEO team.',
      challenge: 'The company needed service pages that rank locally and a way for its SEO team to publish articles on a schedule without touching code.',
      solution: 'I built the site in Next.js with a protected dashboard featuring a rich editor with HTML source mode, SEO fields and checks, and scheduling, with posts committed through a GitHub-based CMS. External article feeds are imported on the server and sanitized before display.',
      impact: 'Service content, estimates and the blog all live on one site, and new articles go live without a developer in the loop.',
      highlights: ['Custom blog dashboard with visual and HTML editing', 'SEO fields and checks per article', 'Scheduled publishing', 'GitHub-based content storage', 'RSS import with sanitized content', 'Estimate and contact forms with email delivery'],
    },
  },
  {
    title: 'Business Financial One',
    category: 'Lead-generation Website',
    technologies: ['React', 'Vite', 'Lead Generation', 'Responsive Design'],
    description:
      'A responsive lead-generation website for a real estate and business financing company, presenting loan programs, a comparison table, a four-step process and an FAQ that guide investors to a funding inquiry.',
    liveUrl: 'https://businessfinancialone.org/',
    githubUrl: 'https://github.com/tahafatmi1/business-financial-one',
    image: projectImage('business-financial-one-mockup'),
    galleryImages: [projectGalleryImage('business-financial-one-homepage', 1600, 9033)],
    video: '/videos/business-financial-one.webm',
    qaStatus: 'live',
    qaLabel: 'Live website',
    caseStudy: {
      headline: 'A financing site that explains the product and makes the next step obvious.',
      challenge: 'Real estate investors compare lenders quickly, so the site had to explain loan programs, terms and the process fast enough to earn an inquiry.',
      solution: 'I built a React and Vite site organized around loan programs, a side-by-side product comparison, financing parameters at a glance, a how-it-works flow and an FAQ, with repeated calls to start an application.',
      impact: 'Visitors can understand the programs and requirements in a single scroll and move straight to getting started.',
      highlights: ['Loan program pages and comparison table', 'Financing parameters at a glance', 'How-it-works process', 'FAQ for common objections', 'Repeated get-started calls to action'],
    },
  },
  {
    title: 'AZ Home Loan Grant',
    category: 'Mortgage Lead-generation Funnel',
    technologies: ['Lead Generation', 'Mobile-first Design', 'Funnel Design'],
    description:
      'A mobile-first Arizona mortgage lead-generation funnel that helps home buyers explore down payment assistance and speak to a loan officer.',
    liveUrl: 'https://azhomeloangrant.com',
    githubUrl: 'https://github.com/tahafatmi1/az-home-loan-grant',
    image: projectImage('az-home-loan-grant-mockup'),
    galleryImages: [projectGalleryImage('az-home-loan-grant-homepage', 1600, 8065)],
    video: '/videos/az-home-loan-grant.webm',
    qaStatus: 'live',
    qaLabel: 'Live website',
    caseStudy: {
      headline: 'A short path from "Need help with a down payment?" to a qualified conversation.',
      challenge: 'Home buyers searching for assistance programs are unsure what they qualify for and leave quickly if the first screen is not clear.',
      solution: 'I built a mobile-first funnel with a direct headline, a clear first action, loan-officer introductions, success stories and a closing prompt, with project documentation kept alongside the code.',
      impact: 'The site gives mortgage prospects one clear action on a phone and gives the lender a focused page to send paid and organic traffic to.',
      highlights: ['Mobile-first landing funnel', 'Single clear call to action', 'Team introduction and success stories', 'Versioned project documentation'],
    },
  },
  {
    title: 'Montgomery Senior Daycare',
    category: 'Lead-generation Website',
    technologies: ['React 19', 'Vite', 'Tailwind CSS', 'Accessibility', 'Conversion Tracking'],
    description:
      'A marketing and lead-generation website for a new adult day care center in Albuquerque, with service and pricing pages, a multi-step registration request and an accessibility toolbar for older visitors.',
    liveUrl: 'https://catch-world-designs.github.io/montgomery-senior-daycare-website/',
    githubUrl: 'https://github.com/Catch-World-Designs/montgomery-senior-daycare-website',
    image: projectImage('montgomery-senior-daycare-mockup'),
    galleryImages: [projectGalleryImage('montgomery-senior-daycare-homepage', 1600, 7486)],
    video: '/videos/montgomery-senior-daycare.webm',
    qaStatus: 'preview',
    qaLabel: 'Live preview',
    caseStudy: {
      headline: 'A site designed for adult children searching on behalf of a parent.',
      challenge: 'Families need to understand services and pricing and reach a person quickly, and the audience includes older visitors who need larger text and simpler interactions.',
      solution: 'I built a React site with clear packages, a multi-step reserve-a-spot flow, a sticky click-to-call bar on mobile and an accessibility toolbar with larger text, high contrast and reduced motion. Conversion tracking hooks and local-business structured data are included.',
      impact: 'Families can compare packages, request a spot or call in a few taps, and the owner is set up to measure leads once analytics accounts are connected.',
      highlights: ['Accessibility toolbar (text size, contrast, motion)', 'Multi-step registration request', 'Sticky mobile call bar', 'Form validation with spam honeypot', 'Conversion tracking hooks', 'LocalBusiness structured data'],
    },
  },
  {
    title: 'La Vie en Rose Flowers',
    category: 'E-commerce Storefront',
    technologies: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS'],
    description:
      'A single-page florist storefront with occasion-based browsing, a wishlist, size options that change the price, a cart and a checkout form with delivery or pickup and add-ons.',
    liveUrl: 'https://catch-world-designs.github.io/la-vie-en-rose-website/',
    githubUrl: 'https://github.com/Catch-World-Designs/la-vie-en-rose-website',
    image: projectImage('la-vie-en-rose-mockup'),
    galleryImages: [projectGalleryImage('la-vie-en-rose-homepage', 1600, 3060)],
    video: '/videos/la-vie-en-rose.webm',
    qaStatus: 'preview',
    qaLabel: 'Live preview',
    caseStudy: {
      headline: 'A flower shop that lets customers choose, customize and order in a few steps.',
      challenge: 'A small florist needed an online storefront that feels as considered as the arrangements, without the cost and weight of a full e-commerce platform.',
      solution: 'I built a React storefront with occasion filters, sorting, product pages with size options, add-ons, a validated checkout and a search overlay. Orders and enquiries open a pre-filled email to the shop, so no backend is required.',
      impact: 'The shop gets a polished storefront that runs as a static site with nothing to host or maintain beyond the pages themselves.',
      highlights: ['Occasion filters and wishlist', 'Size options that change the price', 'Cart and checkout with delivery or pickup', 'Add-ons and delivery windows', 'Search overlay', 'Hash routing for static hosting'],
    },
  },
  {
    title: 'Milano Villa',
    category: 'Furnishings Website',
    technologies: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Playwright'],
    description:
      'A production-minded website for an Italian design and furnishings studio, prerendered for speed and covered by browser tests and visual regression snapshots.',
    liveUrl: 'https://catch-world-designs.github.io/milano-villa/',
    githubUrl: 'https://github.com/Catch-World-Designs/milano-villa',
    image: projectImage('milano-villa-mockup'),
    galleryImages: [projectGalleryImage('milano-villa-homepage', 1600, 7775)],
    video: '/videos/milano-villa.webm',
    qaStatus: 'preview',
    qaLabel: 'Live preview',
    caseStudy: {
      headline: 'A luxury brand site that is as carefully engineered as it is designed.',
      challenge: 'A prototype with a strong visual identity needed to become a maintainable, fast site that keeps its look while dropping runtime dependencies.',
      solution: 'I rebuilt it with React 19, TypeScript, Vite 7 and Tailwind 4, with static prerendering of every public route, locally bundled fonts, responsive WebP imagery, Biome linting, type checks, Playwright browser tests and visual regression snapshots.',
      impact: 'The site loads quickly, preserves the approved design, and has tests that catch visual and functional regressions before release.',
      highlights: ['Static prerendering of all public routes', 'Local fonts and responsive WebP imagery', 'Playwright browser tests', 'Visual regression snapshots', 'Biome linting and type checks', 'CI deploy to GitHub Pages'],
    },
  },
  {
    title: 'One Shot Logistics',
    category: 'Website Concept',
    technologies: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    description:
      'A marketing website for a U.S. freight company with services, a shipment tracking experience, a four-step process and a quote request form. Tracking and the form use sample data until connected to a backend.',
    liveUrl: 'https://catch-world-designs.github.io/one-shot-logistics/',
    githubUrl: 'https://github.com/Catch-World-Designs/one-shot-logistics',
    image: projectImage('one-shot-logistics-mockup'),
    galleryImages: [projectGalleryImage('one-shot-logistics-homepage', 1600, 7962)],
    video: '/videos/one-shot-logistics.webm',
    qaStatus: 'preview',
    qaLabel: 'Live preview',
    caseStudy: {
      headline: 'A freight brand that shows its tracking and quoting experience, not just describes it.',
      challenge: 'Shippers choose carriers on trust and visibility, so the site needed to show tracking and a fast quote path in the first scroll.',
      solution: 'I built a React site with an interactive tracking lookup that returns a route, ETA and milestone timeline for sample shipments, a services section for six freight types, an animated process section and a validated quote form.',
      impact: 'The design demonstrates the product experience and gives the company a front end ready to connect to real tracking and quoting systems.',
      highlights: ['Interactive shipment tracking demo', 'Six freight service types', 'Validated quote request form', 'Scroll-triggered animation', 'Single-file build deployed to GitHub Pages'],
    },
  },
  {
    title: 'Window Therm',
    category: 'Website Redesign',
    technologies: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Router'],
    description:
      'A redesigned eight-page website for a thermal window insert company in upstate New York, with a before and after slider, a scroll story, a video gallery and a contact form.',
    liveUrl: 'https://catch-world-designs.github.io/window-therm-website/',
    githubUrl: 'https://github.com/Catch-World-Designs/window-therm-website',
    image: projectImage('window-therm-mockup'),
    galleryImages: [projectGalleryImage('window-therm-homepage', 1600, 14355)],
    video: '/videos/window-therm.webm',
    qaStatus: 'preview',
    qaLabel: 'Live preview',
    caseStudy: {
      headline: 'A product that is hard to picture, made visible.',
      challenge: 'Thermal inserts are easy to overlook until a homeowner sees the difference, so the site had to show the effect and explain the process.',
      solution: 'I built an eight-page React site with a before and after slider, a scroll story, how-it-works and benefits pages, a filterable video gallery with a lightbox, an FAQ and a contact form, followed by a documented audit of media, layout and local-search data.',
      impact: 'Visitors can see and understand the product quickly, and the client has a written list of what to supply next, such as real job photos and a logo file.',
      highlights: ['Before and after slider', 'Scroll story and video gallery', 'Eight routes with hash routing', 'Local-business structured data', 'Written audit with open items'],
    },
  },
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
