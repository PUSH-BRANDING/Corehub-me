import SEO from '../components/SEO'
import Hero from '../components/Hero'
import Services from '../components/Services'
import Work from '../components/Work'
import Sectors from '../components/Sectors'
import Process from '../components/Process'
import Philosophy from '../components/Philosophy'
import Contact from '../components/Contact'
import { useLang } from '../i18n'
import { fadeInUp } from '../utils/motion'
import { motion, useReducedMotion } from 'framer-motion'
import aboutImage from '../assets/CoreHub Images/About Us Image.png'

export default function Home() {
  const { t, isAr } = useLang()
  const prefersReducedMotion = useReducedMotion()

  return (
    <>
      <SEO path="/" description={t.seo.homeDescription} />
      <Hero />

      <section id="about" style={{ backgroundColor: '#100E0D' }} className="relative z-10 overflow-hidden py-20 text-white md:py-28">
        {/* Desktop full-bleed photo with smooth dark fade on text side matching About us_Refrence */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 hidden md:block">
          <img
            src={aboutImage}
            alt=""
            className={`h-full w-full object-cover ${isAr ? 'object-right' : 'object-left'}`}
          />
          <div
            style={{
              background: isAr
                ? 'linear-gradient(270deg, rgba(16,14,13,0) 0%, rgba(16,14,13,0.16) 36%, rgba(16,14,13,0.9) 52%, rgba(16,14,13,0.98) 62%, #100E0D 100%)'
                : 'linear-gradient(90deg, rgba(16,14,13,0) 0%, rgba(16,14,13,0.16) 36%, rgba(16,14,13,0.9) 52%, rgba(16,14,13,0.98) 62%, #100E0D 100%)',
            }}
            className="absolute inset-0"
          />
        </div>

        {/* Mobile header photo */}
        <div className="mb-10 overflow-hidden md:hidden">
          <img src={aboutImage} alt={t.about.imageDesc} className="aspect-[16/10] w-full object-cover" />
        </div>

        <div className="wrap relative z-10 grid items-center gap-12 md:grid-cols-[1.05fr_1fr]">
          <div className="hidden md:block" aria-hidden="true" />
          <div>
            <motion.div {...fadeInUp(0, prefersReducedMotion)} className="mb-4">
              <p className={`text-xs font-semibold text-white/85 ${isAr ? '' : 'uppercase tracking-[0.16em]'}`}>
                {t.nav.items[0][0]}
              </p>
            </motion.div>
            <motion.h2 {...fadeInUp(0.05, prefersReducedMotion)} className="text-3xl text-white md:text-5xl">
              {t.about.title}
            </motion.h2>
            <motion.div {...fadeInUp(0.12, prefersReducedMotion)} className="mt-6 max-w-lg space-y-3 text-white/75">
              {t.about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            </motion.div>
            <motion.div {...fadeInUp(0.2, prefersReducedMotion)} className="mt-10 grid max-w-lg grid-cols-2 gap-6">
              <div className="border-t-2 border-crimson pt-3">
                <h3 className="text-sm font-semibold text-white">{t.about.visionTitle}</h3>
                <p className="mt-1 text-sm text-white/70">{t.about.visionBody}</p>
              </div>
              <div className="border-t-2 border-white pt-3">
                <h3 className="text-sm font-semibold text-white">{t.about.approachTitle}</h3>
                <p className="mt-1 text-sm text-white/70">{t.about.approachBody}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Services />

      <Work />

      <Sectors />
      <Philosophy />
      <Process />
      <Contact />
    </>
  )
}
