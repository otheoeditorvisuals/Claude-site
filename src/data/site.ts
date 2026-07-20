/**
 * Conteúdo global do site. Edite textos, links e mídia aqui — nunca dentro dos componentes.
 */

export const site = {
  name: 'Otheo',
  wordmark: 'OTHEO',
  roles: ['Video Editor', 'Videomaker', 'Motion Designer'],
  heroSubtitle: 'Histórias cinematográficas para marcas e criadores que se recusam a passar despercebidos.',
  /** Coloque seu demo reel em /public (ex.: /reel.mp4) e referencie aqui. */
  reelVideo: '',
  /** Retrato da seção Sobre (renderizado em preto e branco). Ex.: '/portrait.jpg' */
  portrait: '',
  email: 'otheoeditor@gmail.com',
  instagram: 'https://instagram.com/otheoeditor',
  stats: [
    { value: '50+', label: 'Clientes' },
    { value: '1M+', label: 'Visualizações Geradas' },
  ],
  aboutStatement:
    'Edito como um diretor pensa — cada corte conquista seu lugar, cada frame move a história adiante.',
} as const

export interface Service {
  title: string
  description: string
}

export const services: Service[] = [
  { title: 'Edição de Vídeo', description: 'Ritmo, cadência e cortes que mantêm cada segundo vivo.' },
  { title: 'Videomaking', description: 'Do conceito à câmera até a entrega final.' },
  { title: 'Motion Design', description: 'Tipografia e grafismos que se movem com intenção.' },
  { title: 'Storytelling', description: 'Estrutura que transforma imagens em emoção.' },
  { title: 'Direção Criativa', description: 'Uma única visão conduzida em cada frame.' },
]

export interface Testimonial {
  quote: string
  author: string
  role?: string
}

/**
 * Apenas palavras reais — adicione depoimentos conforme os clientes enviarem.
 * A seção exibe um placeholder elegante até lá.
 */
export const testimonials: Testimonial[] = []
