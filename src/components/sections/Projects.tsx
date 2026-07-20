import { useState } from 'react'
import { categories, projectsByCategory, type Project } from '../../data/projects'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { Lightbox } from './Lightbox'
import { ProjectCard } from './ProjectCard'

/** Quantos slots de "Em Breve" uma categoria vazia exibe. */
const EMPTY_SLOTS = 2

/**
 * Trabalhos Selecionados. Categorias e cards fluem inteiramente de
 * src/data/projects.ts — adicionar um projeto lá o posiciona aqui automaticamente.
 */
export function Projects() {
  const [playing, setPlaying] = useState<Project | null>(null)

  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-32 sm:py-44">
      <SectionHeading eyebrow="Trabalhos Selecionados" title="Cada frame, com propósito." />

      <div className="mt-24 space-y-28 sm:mt-32">
        {categories.map((category, index) => {
          const items = projectsByCategory(category.id)
          const slots: (Project | undefined)[] =
            items.length > 0 ? items : Array.from({ length: EMPTY_SLOTS })

          return (
            <div key={category.id} id={category.id}>
              <Reveal>
                <div className="mb-10 flex items-baseline justify-between border-b border-line pb-6">
                  <div className="flex items-baseline gap-5">
                    <span className="text-xs font-medium tabular-nums text-faint">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-2xl font-semibold tracking-display text-ink sm:text-3xl">
                      {category.label}
                    </h3>
                  </div>
                  <p className="hidden text-sm text-faint sm:block">{category.tagline}</p>
                </div>
              </Reveal>

              <div className="grid gap-6 sm:grid-cols-2">
                {slots.map((project, i) => (
                  <Reveal key={project?.title ?? i} delay={i * 0.08} y={40}>
                    <ProjectCard project={project} onPlay={setPlaying} />
                  </Reveal>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      <Lightbox project={playing} onClose={() => setPlaying(null)} />
    </section>
  )
}
