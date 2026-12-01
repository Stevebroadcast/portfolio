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
]

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug)
}

export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug)
  return projects[(index + 1) % projects.length]
}
