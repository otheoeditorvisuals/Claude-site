import { site } from '../../data/site'
import { Parallax } from '../ui/Parallax'
import { Reveal } from '../ui/Reveal'
import { TextReveal } from '../ui/TextReveal'

/** Retrato + declaração + os dois números que importam. Nada além disso. */
export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-32 sm:py-44">
      <div className="grid items-center gap-16 lg:grid-cols-[5fr_6fr] lg:gap-24">
        {/* Retrato — renderizado em preto e branco; slot elegante com monograma até a foto chegar */}
        <Parallax distance={40}>
          <Reveal>
            <div className="glass relative aspect-[3/4] overflow-hidden rounded-3xl">
              {site.portrait ? (
                <img
                  src={site.portrait}
                  alt={`Retrato de ${site.name}`}
                  loading="lazy"
                  className="size-full object-cover grayscale"
                />
              ) : (
                <div className="grain flex size-full items-center justify-center bg-gradient-to-b from-white/[0.03] to-transparent">
                  <span className="select-none text-[10rem] font-semibold tracking-display text-white/[0.06]">
                    {site.name.charAt(0)}
                  </span>
                </div>
              )}
            </div>
          </Reveal>
        </Parallax>

        <div>
          <Reveal>
            <p className="eyebrow mb-6">Sobre</p>
          </Reveal>
          <TextReveal
            as="h2"
            text={site.aboutStatement}
            delay={0.1}
            className="block text-3xl font-medium leading-[1.2] tracking-display text-ink sm:text-4xl lg:text-[2.75rem]"
          />

          <Reveal delay={0.3}>
            <ul className="mt-10 flex flex-wrap gap-3">
              {site.roles.map((role) => (
                <li
                  key={role}
                  className="glass rounded-full px-5 py-2 text-[13px] font-medium text-mist"
                >
                  {role}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.4}>
            <dl className="mt-14 grid grid-cols-2 gap-8 border-t border-line pt-10">
              {site.stats.map((stat) => (
                <div key={stat.label}>
                  <dd className="text-5xl font-semibold tracking-display text-ink sm:text-6xl">
                    {stat.value}
                  </dd>
                  <dt className="mt-2 text-sm text-faint">{stat.label}</dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
