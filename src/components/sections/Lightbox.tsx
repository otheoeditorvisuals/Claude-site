import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import type { Project } from '../../data/projects'

/** Converte URLs de página do YouTube / Vimeo em players incorporáveis. */
function toEmbedUrl(url: string): string | null {
  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([\w-]{6,})/)
  if (yt) return `https://www.youtube.com/embed/${yt[1]}?autoplay=1&rel=0`
  const vimeo = url.match(/vimeo\.com\/(\d+)/)
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1`
  return null
}

interface LightboxProps {
  project: Project | null
  onClose: () => void
}

/** Player em tela cheia, com fundo escurecido, para os filmes dos projetos. */
export function Lightbox({ project, onClose }: LightboxProps) {
  useEffect(() => {
    if (!project) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [project, onClose])

  const embed = project?.video ? toEmbedUrl(project.video) : null

  return (
    <AnimatePresence>
      {project?.video && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-base/90 p-5 backdrop-blur-xl sm:p-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="w-full max-w-5xl overflow-hidden rounded-2xl border border-line bg-black"
            initial={{ scale: 0.94, y: 24 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, y: 12 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-video w-full">
              {embed ? (
                <iframe
                  src={embed}
                  title={project.title}
                  className="size-full"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video src={project.video} className="size-full" controls autoPlay playsInline />
              )}
            </div>
          </motion.div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar vídeo"
            className="glass absolute right-6 top-6 flex size-11 items-center justify-center rounded-full text-mist transition-colors hover:text-ink"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
