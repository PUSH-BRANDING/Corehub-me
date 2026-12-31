import { motion, useReducedMotion } from 'framer-motion'
import { goTo } from './Navbar'
import { useLang } from '../i18n'
import { fadeInUp } from '../utils/motion'
import partnershipsImage from '../assets/CoreHub Images/Partnerships_Image.png'

export default function Process() {
  const { t, isAr } = useLang()
  const prefersReducedMotion = useReducedMotion()
  const go = id => e => { e.preventDefault(); goTo(id) }

  return (
    <section id="partner" className="relative z-10 overflow-hidden bg-light py-20 text-ink md:py-28">
      {/* Desktop full-bleed exhibition booth photo with smooth #F3F3F3 light fade matching Partnerships_Reference */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 hidden md:block">
        <img
          src={partnershipsImage}
          alt=""
          className={`h-full w-full object-cover ${isAr ? 'object-left' : 'object-right'}`}
        />
        <div
          style={{
            background: isAr
              ? 'linear-gradient(270deg, #F3F3F3 0%, #F3F3F3 38%, rgba(243,243,243,0.92) 48%, rgba(243,243,243,0.38) 62%, rgba(243,243,243,0) 76%)'
              : 'linear-gradient(90deg, #F3F3F3 0%, #F3F3F3 38%, rgba(243,243,243,0.92) 48%, rgba(243,243,243,0.38) 62%, rgba(243,243,243,0) 76%)',
          }}
          className="absolute inset-0"
        />
      </div>

      <div className="wrap relative z-10">
        <div className="max-w-xl">
          <motion.div {...fadeInUp(0, prefersReducedMotion)} className="mb-4">
            <p className={`text-xs font-semibold text-crimson ${isAr ? '' : 'uppercase tracking-[0.16em]'}`}>
              {t.process.eyebrow}
            </p>
          </motion.div>
          <motion.h2 {...fadeInUp(0.08, prefersReducedMotion)} className="text-3xl text-ink md:text-5xl">
            {t.process.title}
          </motion.h2>
          <motion.p {...fadeInUp(0.16, prefersReducedMotion)} className="mt-4 max-w-md text-mute">
            {t.process.subtitle}
          </motion.p>
          <ol className="mt-8 grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-4">
            {t.process.steps.map(([label], i) => (
              <motion.li
                key={label}
                {...fadeInUp(i * 0.08, prefersReducedMotion)}
                className="border-t border-black/20 pt-3"
              >
                <span className="text-xs font-semibold text-crimson">
                  {t.process.stepPrefix} {String(i + 1).padStart(2, '0')}
                </span>
                <p className="mt-1 text-sm text-ink">{label}</p>
              </motion.li>
            ))}
          </ol>
          <motion.div {...fadeInUp(0.24, prefersReducedMotion)} className="mt-9 flex flex-wrap gap-3">
            <a href="#contact" onClick={go('contact')} className="btn btn-crimson">
              {t.process.primaryCta}
            </a>
            <a href="#contact" onClick={go('contact')} className="btn btn-line">
              {t.process.secondaryCta}
            </a>
          </motion.div>
        </div>
      </div>

      {/* Mobile clean image below copy */}
      <div className="mt-10 overflow-hidden md:hidden">
        <img src={partnershipsImage} alt={t.process.imageDesc} className="aspect-[16/10] w-full object-cover" />
      </div>
    </section>
  )
}
