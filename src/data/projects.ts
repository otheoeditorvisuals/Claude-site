/**
 * ————————————————————————————————————————————————————————————————
 * PROJECT SYSTEM — the only file you edit to publish work.
 *
 * Add an entry to `projects` and it automatically appears in the
 * right category section. No layout editing, ever.
 *
 * Example:
 *
 *   {
 *     title: 'Brand Film — Summer Drop',
 *     category: 'short-form',
 *     thumbnail: '/thumbnails/summer-drop.jpg',
 *     video: 'https://www.youtube.com/watch?v=XXXXXXXX',
 *     client: 'Client Name',
 *     description: 'Fast-paced vertical edit with kinetic type.',
 *   }
 * ————————————————————————————————————————————————————————————————
 */

export type CategoryId =
  | 'short-form'
  | 'long-form'
  | 'vsl'
  | 'motion-design'
  | 'videomaking'
  | 'storymaker'

export interface Project {
  title: string
  category: CategoryId
  /** Path under /public or a full URL. Optional — slots look premium without one. */
  thumbnail?: string
  /** YouTube / Vimeo URL or a direct .mp4 path. */
  video?: string
  client?: string
  description?: string
}

export interface Category {
  id: CategoryId
  label: string
  tagline: string
}

export const categories: Category[] = [
  { id: 'short-form', label: 'Short Form', tagline: 'Edits engineered for attention.' },
  { id: 'long-form', label: 'Long Form', tagline: 'Narratives with room to breathe.' },
  { id: 'vsl', label: 'VSL', tagline: 'Sales letters that hold the frame.' },
  { id: 'motion-design', label: 'Motion Design', tagline: 'Type, texture and movement.' },
  { id: 'videomaking', label: 'Videomaking', tagline: 'Directed, shot and finished.' },
  { id: 'storymaker', label: 'Storymaker', tagline: 'Stories built frame by frame.' },
]

export const projects: Project[] = [
  // Add your projects here. Empty categories render premium "Coming Soon" slots.
]

export const projectsByCategory = (id: CategoryId): Project[] =>
  projects.filter((p) => p.category === id)
