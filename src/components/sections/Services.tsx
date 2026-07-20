import { motion } from 'framer-motion'
import { services } from '../../data/site'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

/** Cinco ofícios, um grid silencioso. */
export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-32 sm:py-44">
      <SectionHeading eyebrow="Serviços" title="Uma visão, cinco ofícios." />

      <div className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <Reveal key={service.title} delay={i * 0.07} y={36}>
            <motion.article
              className="group glass h-full rounded-3xl p-8 transition-colors duration-500 hover:border-accent/30 sm:p-10"
              whileHover={{ y: -6 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-xs font-medium tabular-nums text-faint">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-6 text-xl font-semibold tracking-display text-ink">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-mist">{service.description}</p>
              <div className="mt-8 h-px w-8 bg-white/15 transition-all duration-500 group-hover:w-14 group-hover:bg-accent/60" />
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
