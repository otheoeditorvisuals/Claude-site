/**
 * ————————————————————————————————————————————————————————————————
 * SISTEMA DE PROJETOS — o único arquivo que você edita para publicar trabalhos.
 *
 * Adicione uma entrada em `projects` e ela aparece automaticamente
 * na categoria certa. Sem editar layout, nunca.
 *
 * Exemplo:
 *
 *   {
 *     title: 'Filme de Marca — Lançamento de Verão',
 *     category: 'short-form',
 *     thumbnail: '/thumbnails/lancamento-verao.jpg',
 *     video: 'https://www.youtube.com/watch?v=XXXXXXXX',
 *     client: 'Nome do Cliente',
 *     description: 'Edição vertical acelerada com tipografia cinética.',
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
  /** Caminho dentro de /public ou URL completa. Opcional — os slots ficam premium sem ela. */
  thumbnail?: string
  /** URL do YouTube / Vimeo ou caminho direto para um .mp4. */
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
  { id: 'short-form', label: 'Short Form', tagline: 'Edições feitas para prender a atenção.' },
  { id: 'long-form', label: 'Long Form', tagline: 'Narrativas com espaço para respirar.' },
  { id: 'vsl', label: 'VSL', tagline: 'Cartas de venda que seguram o espectador.' },
  { id: 'motion-design', label: 'Motion Design', tagline: 'Tipografia, textura e movimento.' },
  { id: 'videomaking', label: 'Videomaking', tagline: 'Dirigido, filmado e finalizado.' },
  { id: 'storymaker', label: 'Storymaker', tagline: 'Histórias construídas frame a frame.' },
]

export const projects: Project[] = [
  // Adicione seus projetos aqui. Categorias vazias exibem slots premium de "Em Breve".
]

export const projectsByCategory = (id: CategoryId): Project[] =>
  projects.filter((p) => p.category === id)
