export const NAV_ITEMS = [
  { label: 'Home', href: '#home', section: 'home' },
  { label: 'About', href: '#about', section: 'about' },
  { label: 'Services', href: '#services', section: 'services' },
  { label: 'Properties', href: '#properties', section: 'properties' },
  { label: 'Why Choose Us', href: '#why-us', section: 'why-us' },
  { label: 'Testimonials', href: '#testimonials', section: 'testimonials' },
  { label: 'Gallery', href: '#gallery', section: 'gallery' },
  { label: 'Contact', href: '#contact', section: 'contact' },
] as const;

export const SOCIAL_LINKS = {
  instagram: 'https://instagram.com/chideraestates',
  facebook: 'https://facebook.com/chideraestates',
  whatsapp: 'https://wa.me/2341234567890',
  email: 'mailto:info@chideraestates.com',
} as const;

export const THEME_COLORS = {
  primary: '#0f5132',       // Deep Forest Green
  accent: '#d4af37',        // Antique Gold
  secondary: '#b87333',     // Copper Brass
  background: '#faf8f3',    // Warm Ivory
  text: '#1a202c',          // Deep Charcoal
  light: '#d4e4d9',         // Sage Green
  white: '#ffffff',
} as const;

export const ANIMATION_DURATIONS = {
  fast: 0.3,
  normal: 0.5,
  slow: 0.8,
  verySlow: 1.2,
} as const;

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;
