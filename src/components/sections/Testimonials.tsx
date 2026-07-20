import { testimonials } from '../../data/site'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

/**
 * Tipografia pura — sem cards de screenshot. Lê de src/data/site.ts;
 * até as palavras reais dos clientes chegarem, a seção sustenta o espaço
 * com a mesma quietude intencional dos slots de projeto.
 */
export function Testimonials() {
  return (
    <section id="testimonials" className="mx-auto max-w-5xl px-6 py-32 sm:py-44">
      <SectionHeading eyebrow="Depoimentos" title="Na voz de quem confia." align="center" />

      <div className="mt-20">
        {testimonials.length > 0 ? (
          <div className="space-y-24">
            {testimonials.map((t) => (
              <Reveal key={t.quote}>
                <figure className="mx-auto max-w-3xl text-center">
                  <blockquote className="text-2xl font-medium leading-snug tracking-display text-ink sm:text-3xl">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-8">
                    <p className="text-sm font-medium text-ink">{t.author}</p>
                    {t.role && <p className="mt-1 text-sm text-faint">{t.role}</p>}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal>
            <div className="mx-auto max-w-2xl border-y border-line py-16 text-center">
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-faint">
                Em Breve
              </p>
              <p className="mt-5 text-lg text-mist">
                O trabalho fala primeiro. As palavras dos clientes chegam aqui em seguida.
              </p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
