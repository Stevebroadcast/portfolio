/** Personal details used across the portfolio. */
export const siteConfig = {
  name: 'Rachid Arous',
  initials: 'RA',
  role: 'Frontend Developer',
  tagline:
    'Transforming ideas into modern, engaging digital experiences that make your brand stand out.',
  email: 'rachidarous53@gmail.com',
  emailHref: `mailto:rachidarous53@gmail.com?subject=${encodeURIComponent("Let's work together")}&body=${encodeURIComponent("Hi Rachid,\n\nI'd like to discuss a project with you.\n\nBest,\n")}`,
} as const

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const

export type SectionId = (typeof navItems)[number]['id']
