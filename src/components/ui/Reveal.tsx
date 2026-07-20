import { motion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'

const EASE = [0.16, 1, 0.3, 1] as const

interface RevealProps {
  children: ReactNode
  /** Segundos de espera antes de animar a entrada. */
  delay?: number
  /** Distância extra percorrida para cima, em px. */
  y?: number
  className?: string
}

/** Reveal suave com blur usado em todas as seções — a animação da casa. */
export function Reveal({ children, delay = 0, y = 32, className }: RevealProps) {
  const variants: Variants = {
    hidden: { opacity: 0, y, filter: 'blur(10px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 1, ease: EASE, delay },
    },
  }

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
    >
      {children}
    </motion.div>
  )
}
