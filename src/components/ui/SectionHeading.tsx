import { Reveal } from './Reveal'
import { TextReveal } from './TextReveal'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  align?: 'left' | 'center'
}

/** Rótulo eyebrow + headline de display, o ritmo com que toda seção abre. */
export function SectionHeading({ eyebrow, title, align = 'left' }: SectionHeadingProps) {
  return (
    <div className={align === 'center' ? 'text-center' : ''}>
      <Reveal>
        <p className="eyebrow mb-6">{eyebrow}</p>
      </Reveal>
      <TextReveal
        as="h2"
        text={title}
        delay={0.1}
        className="block text-4xl font-semibold tracking-display text-ink sm:text-5xl lg:text-6xl"
      />
    </div>
  )
}
