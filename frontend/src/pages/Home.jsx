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

export default function Home() {
  const { t, isAr } = useLang()
  const prefersReducedMotion = useReducedMotion()

  return (
    <>
      <SEO path="/" description={t.seo.homeDescription} />
      <Hero />

      <section id="about" className="relative z-10 bg-white py-24 text-ink md:py-32">
        <div className="wrap grid items-center gap-12 md:grid-cols-2">
          <motion.div {...fadeInUp(0, prefersReducedMotion)} className="ph aspect-square">
            {t.about.imageTitle}<br />{t.about.imageDesc}
          </motion.div>
          <div>
            <motion.div {...fadeInUp(0, prefersReducedMotion)} className="mb-4">
              <p className={`text-xs font-semibold text-crimson ${isAr ? '' : 'uppercase tracking-[0.16em]'}`}>
                {t.nav.items[0][0]}
              </p>
            </motion.div>
            <motion.h2 {...fadeInUp(0.05, prefersReducedMotion)} className="text-3xl text-ink md:text-5xl">
              {t.about.title}
            </motion.h2>
            <motion.div {...fadeInUp(0.12, prefersReducedMotion)} className="mt-6 max-w-lg space-y-3 text-mute">
              {t.about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            </motion.div>
            <motion.div {...fadeInUp(0.2, prefersReducedMotion)} className="mt-10 grid max-w-lg grid-cols-2 gap-6">
              <div className="border-t-2 border-crimson pt-3">
                <h3 className="text-sm font-semibold text-ink">{t.about.visionTitle}</h3>
                <p className="mt-1 text-sm text-mute">{t.about.visionBody}</p>
              </div>
              <div className="border-t-2 border-ink pt-3">
                <h3 className="text-sm font-semibold text-ink">{t.about.approachTitle}</h3>
                <p className="mt-1 text-sm text-mute">{t.about.approachBody}</p>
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
