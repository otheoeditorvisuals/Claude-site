import { site } from '../../data/site'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { TextReveal } from '../ui/TextReveal'

/** O final de luxo: espaço quase vazio, uma mensagem, uma ação. */
export function FinalCTA() {
  return (
    <section id="contact" className="grain relative overflow-hidden py-44 sm:py-60">
      {/* Um único ponto de luz atrás da mensagem */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(closest-side, rgba(155,140,255,0.07), transparent 70%)',
        }}
      />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        <Reveal>
          <p className="eyebrow mb-8">Próximo Passo</p>
        </Reveal>
        <TextReveal
          as="h2"
          text="Vamos criar algo inesquecível."
          delay={0.1}
          className="block text-[clamp(2.5rem,7vw,5.5rem)] font-semibold leading-[1.05] tracking-display text-ink"
        />
        <Reveal delay={0.5}>
          <div className="mt-14">
            <Button href={`mailto:${site.email}`}>Iniciar um Projeto</Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
