import type { ReactNode } from 'react'
import { Magnetic } from './Magnetic'

interface ButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'solid' | 'ghost'
}

const styles = {
  solid:
    'bg-ink text-base hover:bg-white transition-colors duration-300',
  ghost:
    'glass text-ink hover:border-accent/50 hover:bg-white/[0.07] transition-all duration-300',
} as const

/** Botão pílula magnético — os únicos dois estilos de botão do site. */
export function Button({ children, href, onClick, variant = 'solid' }: ButtonProps) {
  const className = `inline-flex items-center justify-center rounded-full px-8 py-4 text-sm font-medium tracking-wide ${styles[variant]}`

  return (
    <Magnetic>
      {href ? (
        <a href={href} onClick={onClick && ((e) => { e.preventDefault(); onClick() })} className={className}>
          {children}
        </a>
      ) : (
        <button type="button" onClick={onClick} className={className}>
          {children}
        </button>
      )}
    </Magnetic>
  )
}
