/** Centralized project data for the portfolio and case-study pages. */
export const projectCategories = [
  'Websites',
  'E-commerce',
  'Dashboard',
  'UI/UX',
  'Applications',
  'Frontend Development',
] as const

export type ProjectCategory = (typeof projectCategories)[number]

export type ProjectImage = {
  src: string
  alt: string
}

export type Project = {
  id: string
  slug: string
  title: string
  subtitle: string
  chapter: string
  description: string
  longDescription: string[]
  overview: string[]
  category: ProjectCategory[]
  technologies: string[]
  stack: string[]
  technologyDetails: { name: string; description: string }[]
  thumbnail: ProjectImage
  gallery: ProjectImage[]
  year: number
  liveUrl: string | null
  githubUrl: string | null
  featured: boolean
  isConcept: boolean
  objectives: string[]
  designApproach: string[]
  features: string[]
  disclaimer: string
  challenges: string[]
  solutions: string[]
  finalResult: string
}

export const FALLBACK_IMAGE = '/placeholder.svg'

export const projects: Project[] = [
  {
    id: 'p-001',
    slug: 'novak',
    title: 'NØVAK',
    subtitle: 'Fashion E-commerce',
    chapter: 'FW26 — Chapter 01',
    description:
      'An editorial streetwear storefront designed to give a fictional fashion label a recognizable digital identity.',
    longDescription: [
      'NØVAK is a fictional streetwear fashion label created as a frontend development portfolio project. The goal was to build a premium e-commerce experience that combines bold editorial art direction, contemporary streetwear aesthetics, and a smooth shopping experience.',
      'Inspired by modern international fashion brands, the storefront focuses on strong visual storytelling, expressive typography, and carefully presented collections while keeping navigation and shopping interactions intuitive across all devices.',
    ],
    overview: [
      'NØVAK is an editorial streetwear storefront designed to give a fictional fashion label a recognizable digital identity.',
      'The experience combines high-quality fashion photography, a distinctive black, white, and red visual palette, and a carefully structured product presentation.',
      'Beyond its visual direction, the project focuses on delivering a realistic shopping experience through interactive product displays, filtering, product selection, and a responsive shopping bag.',
    ],
    category: ['E-commerce', 'UI/UX', 'Frontend Development'],
    technologies: ['React', 'Tailwind CSS', 'Framer Motion', 'JavaScript', 'Vercel'],
    stack: ['React', 'Tailwind CSS', 'Framer Motion'],
    technologyDetails: [
      { name: 'React', description: 'Component-based frontend architecture and interactive UI.' },
      { name: 'Tailwind CSS', description: 'Responsive styling and a consistent design system.' },
      { name: 'Framer Motion', description: 'Smooth transitions and interactive animations.' },
      { name: 'JavaScript', description: 'Shopping interactions, filtering, and application logic.' },
      { name: 'Vercel', description: 'Deployment and live hosting.' },
    ],
    thumbnail: {
      src: '/projects/novak-cover.png',
      alt: 'NØVAK homepage campaign featuring a monochrome portrait, bold after-hours headline, and red campaign ticker.',
    },
    gallery: [
      {
        src: '/projects/novak-cover.png',
        alt: 'NØVAK homepage campaign featuring a monochrome portrait, bold after-hours headline, and red campaign ticker.',
      },
      {
        src: '/projects/novak-detail.png',
        alt: 'NØVAK streetwear tee quick view with product photo, color and size selection, price, and add-to-bag button.',
      },
    ],
    year: 2026,
    liveUrl: 'https://n0vak.vercel.app/',
    githubUrl: null,
    featured: true,
    isConcept: true,
    objectives: [
      'Establish a distinctive brand identity: Create a recognizable visual language inspired by contemporary premium streetwear labels.',
      'Deliver a premium shopping experience: Combine editorial photography, bold typography, and clean product layouts.',
      'Improve product discovery: Make collections easier to explore through interactive filtering and product quick views.',
      'Build responsive interactions: Ensure the shopping experience feels natural and intuitive on desktop, tablet, and mobile.',
      'Demonstrate frontend expertise: Develop reusable React components, responsive layouts, and smooth animations.',
    ],
    designApproach: [
      'The design direction draws inspiration from contemporary streetwear campaigns and premium international fashion storefronts.',
      "A cohesive black, white, and red palette establishes the brand's identity, while large headlines and editorial photography create a strong visual presence.",
      'Product imagery plays a central role in the experience, supported by minimal interface elements, consistent spacing, and clear typography.',
      'Animations are intentionally subtle and functional, enhancing interactions without distracting from the products or overall shopping experience.',
      'The result is a storefront that balances strong visual identity with practical usability.',
    ],
    features: [
      'Editorial Homepage: Campaign-focused hero section, featured collections, and fashion storytelling.',
      'Premium Product Grid: Consistent product cards with photography, pricing, and collection labels.',
      'Interactive Product Filtering: Browse products by category and collection.',
      'Product Quick View: Explore product information without leaving the collection.',
      'Functional Shopping Bag: Animated bag counter and interactive cart drawer.',
      'Product Selection: Choose available sizes and colors before adding products to the bag.',
      'Bilingual Experience: Switch between English and French.',
      'Responsive Navigation: Optimized navigation for desktop and mobile.',
      'Interactive FAQ: Expandable answers to common shopping questions.',
      'Newsletter Interface: Form validation with demonstration-only subscription behavior.',
    ],
    disclaimer: 'All product information, prices in TND, and shopping data are fictional demonstration content. No real orders or payments are processed.',
    challenges: [
      'Creating a recognizable fashion identity: The website needed to feel like an established streetwear brand rather than a generic e-commerce template.',
      'Balancing visual quality and usability: Large campaign images and expressive layouts could make product discovery less straightforward.',
      'Building a smooth shopping experience: Shopping interactions needed to remain simple and predictable across different screen sizes.',
      'Maintaining responsive performance: High-resolution photography and animations could affect loading performance and the mobile experience.',
    ],
    solutions: [
      'Developed a consistent visual identity through custom typography, a black, white, and red palette, editorial photography, and distinctive brand elements.',
      'Organized the storefront into clear sections, maintained consistent product grids, and used intuitive navigation and filtering.',
      'Implemented interactive product selection, quick views, an animated shopping bag, and responsive navigation.',
      'Used responsive image presentation, appropriate image sizing, lazy loading where applicable, and considered reduced-motion preferences.',
    ],
    finalResult:
      'NØVAK brings together fashion-focused art direction, a distinctive brand identity, and modern frontend development in a complete e-commerce concept. The project demonstrates the ability to translate a creative brand direction into a polished, responsive, and interactive digital experience.',
  },
  {
    id: 'p-002',
    slug: 'elora',
    title: 'ELORA',
    subtitle: 'Fine Jewelry E-commerce',
    chapter: 'Golden Hour — Chapter 02',
    description:
      'A refined jewelry storefront concept where quiet luxury, warm metallic details, and intimate product presentation create an elegant shopping experience.',
    longDescription: [
      'Elora is a fictional fine jewelry store created as a frontend and visual design case study. The concept presents timeless jewelry through a restrained editorial interface inspired by premium fashion houses.',
      'The experience balances a warm, sophisticated brand identity with clear product discovery, finishing options, and an accessible add-to-bag flow.',
    ],
    overview: [
      'Elora is a luxury jewelry storefront concept built around polished editorial photography and understated elegance.',
      'The interface pairs a warm ivory canvas, deep burgundy accents, and elegant serif typography to communicate a sense of craftsmanship and exclusivity.',
      'Product pages are designed to make material, size, and finish choices feel simple while preserving the refined visual character of the brand.',
    ],
    category: ['E-commerce', 'UI/UX', 'Frontend Development'],
    technologies: ['React', 'Tailwind CSS', 'Framer Motion', 'JavaScript', 'Responsive UI'],
    stack: ['React', 'Tailwind CSS', 'Framer Motion'],
    technologyDetails: [
      { name: 'React', description: 'Reusable components for the storefront and product-detail experience.' },
      { name: 'Tailwind CSS', description: 'A consistent responsive layout and a refined visual system.' },
      { name: 'Framer Motion', description: 'Subtle transitions that support the editorial shopping experience.' },
      { name: 'JavaScript', description: 'Product options, quantity controls, and interactive shopping behavior.' },
      { name: 'Responsive UI', description: 'Consistent presentation across desktop, tablet, and mobile screens.' },
    ],
    thumbnail: {
      src: '/projects/elora-cover.png',
      alt: 'Elora jewelry concept homepage with a pearl-and-gold campaign, model portraits, and Aurelia chain necklace feature.',
    },
    gallery: [
      {
        src: '/projects/elora-cover.png',
        alt: 'Elora homepage concept featuring the Golden Hour collection and luxury jewelry campaign imagery.',
      },
      {
        src: '/projects/elora-detail.png',
        alt: 'Elora Aurelia Chain Necklace product detail page with finish and length selection.',
      },
    ],
    year: 2026,
    liveUrl: null,
    githubUrl: null,
    featured: true,
    isConcept: true,
    objectives: [
      'Create a quiet-luxury visual identity: Express elegance through warm neutrals, burgundy details, and editorial typography.',
      'Present jewelry with confidence: Use close, restrained product imagery to communicate scale and finish.',
      'Simplify product decisions: Provide clear controls for length, metal finish, quantity, and shopping actions.',
      'Build a cohesive storefront: Carry the campaign design language consistently into collection and product pages.',
      'Deliver a premium responsive experience: Preserve visual quality and usability across screen sizes.',
    ],
    designApproach: [
      'The concept uses an ivory and warm-gold palette, deep plum accents, high-contrast serif headlines, and compact navigation to evoke a modern jewelry house.',
      'Large editorial imagery establishes the brand while the shopping interface stays quiet, clear, and closely structured.',
      'Product options use strong borders and a controlled selection state so the customer can understand available choices at a glance.',
      'Details, policies, and purchase actions are separated into clear sections, reducing friction without removing the sense of refinement.',
    ],
    features: [
      'Editorial Homepage: Warm campaign imagery, collection messaging, and featured product content.',
      'Luxury Navigation: A restrained header for collections, arrivals, brand story, and contact.',
      'Product Detail Layout: Large product imagery paired with clear name, price, and purchase information.',
      'Length Selection: Product control for multiple chain lengths.',
      'Finish Selection: Yellow gold and rose gold finish options.',
      'Quantity and Bag Interface: Quantity controls and a clear add-to-bag action.',
      'Shopping Reassurance: Shipping, return, and craftsmanship policy information.',
      'Concept Policy Sections: Clear demonstration-only content for delivery and returns.',
      'Responsive Commerce UI: Carefully adapted layouts for desktop and mobile.',
      'Editorial Gallery: Consistent imagery for campaign and product presentation.',
    ],
    disclaimer: 'Elora is a fictional jewelry store concept. Product names, prices, policies, and shopping information are demonstration content.',
    challenges: [
      'Balancing exclusivity with clarity: The design needed to feel premium while product options remained easy to understand.',
      'Communicating fine details: Small jewelry details require an interface that supports close, detailed imagery.',
      'Creating an elegant product decision flow: Length and finish options had to feel considered rather than overly technical.',
      'Preserving visual character on smaller screens: The editorial layout needed to adapt without losing hierarchy or readability.',
    ],
    solutions: [
      'Used a restrained palette, distinctive typography, spacious layouts, and compact burgundy accents to establish the brand identity.',
      'Designed a gallery-led product section with clear thumbnails and a large primary product view.',
      'Added visible, consistent selection states and a simple quantity and add-to-bag control.',
      'Used responsive content stacks and scalable typography to retain a premium hierarchy across breakpoints.',
    ],
    finalResult:
      'Elora demonstrates how quiet luxury can translate into a functional digital storefront. The concept combines editorial art direction, jewelry-focused product presentation, and clear e-commerce interactions in a cohesive responsive experience.',
  },
]

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug)
}

export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug)
  return projects[(index + 1) % projects.length]
}
