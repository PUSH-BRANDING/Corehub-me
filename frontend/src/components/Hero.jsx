import { motion, useReducedMotion } from 'framer-motion'
import { goTo } from './Navbar'
import { useLang } from '../i18n'
import { fadeInUp } from '../utils/motion'
import heroImage from '../assets/hero-image.png'

function renderHighlightedLine(line, isLast, isAr) {
  if (!isLast) return line
  if (isAr) return <span className="text-crimson">{line}</span>
  const marker = 'Middle East'
  const idx = line.indexOf(marker)
  if (idx === -1) return <span className="text-crimson">{line}</span>
  return (
    <>
      {line.slice(0, idx)}
      <span className="text-crimson">{marker}</span>
      {line.slice(idx + marker.length)}
    </>
  )
}

export default function Hero() {
  const { t, isAr } = useLang()
  const prefersReducedMotion = useReducedMotion()
  const go = id => e => { e.preventDefault(); goTo(id) }

  return (
    <section
      id="hero"
      className="relative z-10 flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-ink pt-24 text-white md:pt-32"
    >
      {/* Full-bleed interior background image with gentle slow zoom */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <motion.img
          src={heroImage}
          alt={t.hero.imageAlt}
          initial={prefersReducedMotion ? false : { scale: 1 }}
          animate={prefersReducedMotion ? undefined : { scale: 1.08 }}
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 22, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }
          }
          className="h-full w-full object-cover will-change-transform"
        />
        {/* Left-to-right (or RTL right-to-left) dark gradient scrim for crisp readability */}
        <div
          style={{
            background: isAr
              ? 'linear-gradient(270deg, rgba(0,0,0,0.94) 0%, rgba(0,0,0,0.78) 46%, rgba(0,0,0,0.28) 100%)'
              : 'linear-gradient(90deg, rgba(0,0,0,0.94) 0%, rgba(0,0,0,0.78) 46%, rgba(0,0,0,0.28) 100%)',
          }}
          className="absolute inset-0"
        />
        {/* Soft top & bottom edge gradient for transparent header and bottom strip */}
        <div
          style={{
            background:
              'linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, transparent 22%, transparent 68%, rgba(0,0,0,0.88) 100%)',
          }}
          className="absolute inset-0"
        />
      </div>

      {/* Main Hero Content */}
      <div className="wrap relative z-10 my-auto py-12 md:py-16">
        <div className="max-w-4xl">
          <motion.div {...fadeInUp(0.08, prefersReducedMotion)} className="mb-5">
            <p className={`text-xs font-semibold text-light ${isAr ? '' : 'uppercase tracking-[0.18em]'}`}>
              {t.hero.eyebrow}
            </p>
          </motion.div>

          <h1
            className={`text-[2rem] text-white sm:text-4xl md:text-5xl lg:text-[3.5rem] xl:text-[4.1rem] ${
              isAr ? 'font-semibold leading-[1.24]' : 'font-light leading-[1.08]'
            }`}
          >
            {t.hero.lines.map((line, i) => (
              <motion.span
                key={line}
                className="block"
                {...fadeInUp(0.2 + i * 0.1, prefersReducedMotion)}
              >
                {renderHighlightedLine(line, i === t.hero.lines.length - 1, isAr)}
              </motion.span>
            ))}
          </h1>

          <motion.p
            {...fadeInUp(0.52, prefersReducedMotion)}
            className="mt-6 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base"
          >
            {t.hero.lead}
          </motion.p>

          <motion.div {...fadeInUp(0.66, prefersReducedMotion)} className="mt-9 flex flex-wrap gap-3">
            <a href="#partner" onClick={go('partner')} className="btn btn-primary">
              {t.hero.primaryCta}
            </a>
            <a href="#brands" onClick={go('brands')} className="btn btn-secondary">
              {t.hero.secondaryCta}
            </a>
          </motion.div>
        </div>
      </div>

      {/* Slim Bottom Edge Markets Trust Strip */}
      <motion.div
        {...fadeInUp(0.76, prefersReducedMotion)}
        className="relative z-10 border-t border-white/15 bg-black/50 backdrop-blur-sm"
      >
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-4 text-xs">
          <span
            className={`font-semibold text-white/65 ${
              isAr ? '' : 'uppercase tracking-[0.18em]'
            }`}
          >
            {t.hero.stripLabel}
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-semibold text-white/90">
            {t.hero.stripItems.map((market, idx) => (
              <span key={market} className="inline-flex items-center gap-2">
                {idx > 0 && (
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-crimson" />
                )}
                <span>{market}</span>
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
