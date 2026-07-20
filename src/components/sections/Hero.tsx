import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { site } from '../../data/site'
import { scrollToSection } from '../../lib/scroll'
import { Button } from '../ui/Button'

const EASE = [0.16, 1, 0.3, 1] as const

/**
 * Abertura cinematográfica em tela cheia. Reproduz o demo reel (mudo, em loop)
 * quando `site.reelVideo` está definido; caso contrário, um campo de luz que
 * respira lentamente ocupa o lugar — proposital, não provisório.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 140])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} id="top" className="grain relative flex min-h-svh items-center justify-center overflow-hidden">
      {/* Fundo: demo reel, ou o substituto cinematográfico */}
      <div className="absolute inset-0">
        {site.reelVideo ? (
          <video
            className="size-full object-cover"
            src={site.reelVideo}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
        ) : (
          <motion.div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 size-[130vmax] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                'radial-gradient(closest-side, rgba(255,255,255,0.055), rgba(155,140,255,0.025) 45%, transparent 70%)',
            }}
            animate={reduced ? undefined : { scale: [1, 1.12, 1] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
        {/* Overlay escuro + vinheta mantém a tipografia legível sobre qualquer footage */}
        <div className="absolute inset-0 bg-base/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#090909_100%)]" />
      </div>

      <motion.div
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 text-center"
      >
        <motion.p
          className="eyebrow mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
        >
          Pós-Produção Premium
        </motion.p>

        <h1 className="text-[clamp(2.75rem,9vw,6.5rem)] font-semibold leading-[1.02] tracking-display text-ink">
          {site.roles.map((role, i) => (
            <span key={role} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
              <motion.span
                className="block will-change-transform"
                initial={{ y: '110%', filter: 'blur(8px)' }}
                animate={{ y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1.1, ease: EASE, delay: 0.35 + i * 0.13 }}
              >
                {role}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="mt-8 max-w-md text-base text-mist sm:text-lg"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.95 }}
        >
          {site.heroSubtitle}
        </motion.p>

        <motion.div
          className="mt-12 flex flex-col items-center gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 1.1 }}
        >
          <Button href="#work" onClick={() => scrollToSection('#work')}>
            Ver Projetos
          </Button>
          <Button variant="ghost" href="#contact" onClick={() => scrollToSection('#contact')}>
            Vamos Trabalhar Juntos
          </Button>
        </motion.div>
      </motion.div>

      {/* Indicador de rolagem */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
      >
        <div className="h-14 w-px overflow-hidden bg-white/10">
          <motion.div
            className="h-1/2 w-full bg-white/60"
            animate={reduced ? undefined : { y: ['-100%', '200%'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  )
}
