import { motion } from 'framer-motion'
import type { Project } from '../../data/projects'

function PlayGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="ml-0.5 size-5 fill-current" aria-hidden="true">
      <path d="M8 5.5v13a1 1 0 0 0 1.53.85l10.2-6.5a1 1 0 0 0 0-1.7L9.53 4.65A1 1 0 0 0 8 5.5Z" />
    </svg>
  )
}

interface ProjectCardProps {
  project?: Project
  onPlay?: (project: Project) => void
}

/**
 * Um slot de vídeo. Com projeto, exibe a thumbnail e abre o filme;
 * sem projeto, renderiza o estado intencional de "Em Breve" — mesma moldura,
 * mesmo acabamento, para o grid nunca parecer inacabado.
 */
export function ProjectCard({ project, onPlay }: ProjectCardProps) {
  const interactive = Boolean(project?.video)

  const inner = (
    <motion.div
      className="group relative aspect-video w-full overflow-hidden rounded-2xl border border-line bg-gradient-to-b from-white/[0.04] to-white/[0.01]"
      whileHover={{ scale: 1.015 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {project?.thumbnail && (
        <img
          src={project.thumbnail}
          alt=""
          loading="lazy"
          className="absolute inset-0 size-full object-cover opacity-80 transition-all duration-700 group-hover:scale-[1.04] group-hover:opacity-100"
        />
      )}

      {/* Brilho suave de vidro */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.05),transparent_60%)]" />

      {/* Controle de play centralizado */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="glass flex size-16 items-center justify-center rounded-full text-ink/80 transition-all duration-500 group-hover:scale-110 group-hover:border-accent/40 group-hover:text-ink sm:size-[4.5rem]">
          <PlayGlyph />
        </div>
      </div>

      {/* Barra de legenda */}
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
        {project ? (
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-ink">{project.title}</p>
            {project.client && <p className="mt-0.5 text-xs text-faint">{project.client}</p>}
          </div>
        ) : (
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-faint transition-colors duration-500 group-hover:text-mist">
            Em Breve
          </p>
        )}
      </div>
    </motion.div>
  )

  if (interactive && project) {
    return (
      <button
        type="button"
        onClick={() => onPlay?.(project)}
        className="block w-full text-left"
        aria-label={`Reproduzir ${project.title}`}
      >
        {inner}
      </button>
    )
  }

  return inner
}
