import { motion, type Variants } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1] as const

const word: Variants = {
  hidden: { y: '110%' },
  visible: { y: 0, transition: { duration: 0.9, ease: EASE } },
}

interface TextRevealProps {
  text: string
  /** Segundos antes de a primeira palavra animar. */
  delay?: number
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
}

/**
 * Reveal de headline palavra por palavra. O observador de visibilidade fica
 * no pai (sempre visível) — as palavras mascaradas só recebem variants, então
 * a animação dispara de forma confiável mesmo com cada palavra começando
 * totalmente oculta pelo clip.
 */
export function TextReveal({ text, delay = 0, className, as = 'span' }: TextRevealProps) {
  const MotionTag = motion[as]
  const words = text.split(' ')

  return (
    <MotionTag
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
    >
      {words.map((w, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom"
          aria-hidden="true"
        >
          <motion.span className="inline-block will-change-transform" variants={word}>
            {w}
          </motion.span>
          {i < words.length - 1 && ' '}
        </span>
      ))}
    </MotionTag>
  )
}
