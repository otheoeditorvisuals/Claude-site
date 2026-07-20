import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useState } from 'react'
import { site } from '../../data/site'
import { scrollToSection } from '../../lib/scroll'

const links = [
  { label: 'Trabalhos', hash: '#work' },
  { label: 'Sobre', hash: '#about' },
  { label: 'Serviços', hash: '#services' },
  { label: 'Contato', hash: '#contact' },
]

/** Navbar flutuante de vidro — recua ao rolar para baixo, retorna ao rolar para cima. */
export function Navbar() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0
    setHidden(latest > previous && latest > 160)
  })

  const go = (hash: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    scrollToSection(hash)
  }

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.header
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-0 top-5 z-50 flex justify-center px-5"
        >
          <nav
            aria-label="Navegação principal"
            className="glass flex w-full max-w-2xl items-center justify-between rounded-full py-2.5 pl-6 pr-2.5"
          >
            <a
              href="#top"
              onClick={go('#top')}
              className="text-sm font-semibold tracking-[0.22em] text-ink"
            >
              {site.wordmark}
            </a>
            <div className="hidden items-center gap-1 sm:flex">
              {links.map((link) => (
                <a
                  key={link.hash}
                  href={link.hash}
                  onClick={go(link.hash)}
                  className="rounded-full px-4 py-2 text-[13px] font-medium text-mist transition-colors duration-300 hover:text-ink"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <a
              href={`mailto:${site.email}`}
              className="rounded-full bg-ink px-5 py-2.5 text-[13px] font-medium text-base transition-colors duration-300 hover:bg-white sm:hidden"
            >
              Contato
            </a>
            <a
              href="#contact"
              onClick={go('#contact')}
              className="hidden rounded-full bg-ink px-5 py-2.5 text-[13px] font-medium text-base transition-colors duration-300 hover:bg-white sm:block"
            >
              Vamos Conversar
            </a>
          </nav>
        </motion.header>
      )}
    </AnimatePresence>
  )
}
