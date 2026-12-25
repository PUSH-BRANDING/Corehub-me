import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { contact } from '../content'
import { goTo } from './Navbar'
import { useLang } from '../i18n'
import { fadeInUp } from '../utils/motion'
import { FinalLogoLight } from './BrandLogo'

export default function Footer() {
  const { t, isAr, setLang } = useLang()
  const prefersReducedMotion = useReducedMotion()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const f = t.footer

  const jump = (e, id) => {
    e.preventDefault()
    if (pathname !== '/') {
      navigate('/')
      setTimeout(() => goTo(id), 250)
    } else {
      goTo(id)
    }
  }

  const goTop = () => {
    if (pathname !== '/') {
      navigate('/')
    } else {
      window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' })
      if (window.location.hash) history.replaceState(null, '', '/')
    }
  }

  return (
    <footer className="relative z-10 border-t border-white/15 bg-ink text-light">
      <div className="wrap py-12 md:py-14">
        {/* Level 1: Logo + inline EN | العربية toggle */}
        <motion.div
          {...fadeInUp(0, prefersReducedMotion)}
          className="flex items-center justify-between gap-6 pb-6"
        >
          <button
            type="button"
            onClick={goTop}
            aria-label={t.nav.homeAria}
            dir="ltr"
            className="inline-flex items-center text-left"
          >
            <FinalLogoLight className="h-9 md:h-10" alt="CoreHub ME" />
          </button>

          <div
            dir="ltr"
            role="group"
            aria-label={t.nav.langAria}
            className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={!isAr}
              className={`transition-colors ${!isAr ? 'text-white' : 'text-white/45 hover:text-white'}`}
            >
              EN
            </button>
            <span aria-hidden="true" className="text-white/35">|</span>
            <button
              type="button"
              onClick={() => setLang('ar')}
              aria-pressed={isAr}
              className={`transition-colors ${isAr ? 'text-white' : 'text-white/45 hover:text-white'}`}
            >
              العربية
            </button>
          </div>
        </motion.div>

        {/* Horizontal hairline divider */}
        <div className="border-t border-white/25" />

        {/* Level 2: Numbered horizontal links + red-bordered CTA button */}
        <motion.div
          {...fadeInUp(0.08, prefersReducedMotion)}
          className="flex flex-col justify-between gap-6 py-7 md:flex-row md:items-center"
        >
          <nav aria-label={f.exploreHeading} className="flex flex-wrap items-center gap-x-7 gap-y-3">
            {f.exploreLinks.map(([l, id], i) => (
              <a
                key={id}
                href={'/#' + id}
                onClick={e => jump(e, id)}
                className={`inline-flex items-center gap-1.5 text-xs font-semibold text-white transition-colors hover:text-white/70 ${
                  isAr ? '' : 'uppercase tracking-[0.08em]'
                }`}
              >
                <span className="text-white/60">{String(i + 1).padStart(2, '0')}</span>
                <span>{l}</span>
              </a>
            ))}
          </nav>

          <a
            href="/#contact"
            onClick={e => jump(e, 'contact')}
            className={`inline-flex shrink-0 items-center justify-center gap-2 self-start border border-crimson bg-transparent px-5 py-3 text-xs font-semibold text-white transition-colors duration-200 hover:bg-crimson md:self-auto ${
              isAr ? '' : 'uppercase tracking-[0.1em]'
            }`}
          >
            <span>{t.nav.cta}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </motion.div>

        {/* Description & Contact meta line */}
        <motion.div
          {...fadeInUp(0.12, prefersReducedMotion)}
          className="flex flex-col justify-between gap-4 pb-6 text-xs text-white/70 lg:flex-row lg:items-center"
        >
          <p className="max-w-xl leading-relaxed">{f.description}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span dir="ltr" className="inline-block">{contact.phone}</span>
            <a dir="ltr" className="inline-block transition-colors hover:text-white" href={'mailto:' + contact.email}>{contact.email}</a>
            <span>{f.hoursShort}</span>
            <span>{t.contactSection.office}</span>
          </div>
        </motion.div>

        {/* Markets strip */}
        <motion.div
          {...fadeInUp(0.14, prefersReducedMotion)}
          className="border-t border-white/15 pt-5 text-xs text-white/70"
        >
          <span className="me-4 font-semibold text-white">{f.marketsLabel}</span>
          {[...t.markets.items.map(m => m[0]), f.widerGcc].map(m => (
            <span key={m} className="me-5 inline-block">{m}</span>
          ))}
        </motion.div>

        {/* Copyright & Legal links */}
        <motion.div
          {...fadeInUp(0.16, prefersReducedMotion)}
          className="mt-5 flex flex-col justify-between gap-3 border-t border-white/15 pt-5 text-xs text-white/65 md:flex-row"
        >
          <span>{f.copyright}</span>
          <span className="flex flex-wrap gap-5">
            <Link className="underline transition-colors hover:text-white" to="/privacy">{f.privacy}</Link>
            <Link className="underline transition-colors hover:text-white" to="/terms">{f.terms}</Link>
            <span>{f.socialPlaceholder}</span>
          </span>
        </motion.div>
      </div>
    </footer>
  )
}
