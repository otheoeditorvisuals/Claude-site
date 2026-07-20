/**
 * Site-wide content. Edit copy, links and media here — never inside components.
 */

export const site = {
  name: 'Otheo',
  wordmark: 'OTHEO',
  roles: ['Video Editor', 'Videomaker', 'Motion Designer'],
  heroSubtitle: 'Cinematic stories for brands and creators who refuse to blend in.',
  /** Drop a demo-reel file in /public (e.g. /reel.mp4) and reference it here. */
  reelVideo: '',
  /** Portrait for the About section (rendered black & white). e.g. '/portrait.jpg' */
  portrait: '',
  email: 'otheoeditor@gmail.com',
  instagram: 'https://instagram.com/otheoeditor',
  stats: [
    { value: '50+', label: 'Clients' },
    { value: '1M+', label: 'Views Generated' },
  ],
  aboutStatement:
    'I edit like a director thinks — every cut earns its place, every frame moves the story forward.',
} as const

export interface Service {
  title: string
  description: string
}

export const services: Service[] = [
  { title: 'Video Editing', description: 'Rhythm, pacing and cuts that keep every second alive.' },
  { title: 'Videomaking', description: 'From concept to camera to final delivery.' },
  { title: 'Motion Design', description: 'Typography and graphics that move with intention.' },
  { title: 'Storytelling', description: 'Structure that turns footage into feeling.' },
  { title: 'Creative Direction', description: 'A single vision carried through every frame.' },
]

export interface Testimonial {
  quote: string
  author: string
  role?: string
}

/**
 * Real words only — add testimonials as clients share them.
 * The section renders an elegant placeholder until then.
 */
export const testimonials: Testimonial[] = []
