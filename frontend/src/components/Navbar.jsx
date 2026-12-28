import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useLang } from '../i18n'
import { FinalLogoLight } from './BrandLogo'

export function goTo(id) {
  const el = document.getElementById(id); if (!el) return false
  window.__lenis ? window.__lenis.scrollTo(el, { offset: -72 }) : el.scrollIntoView({ behavior: 'smooth' })
  history.replaceState(null, '', '#' + id); return true
}

export function LangToggle() {
  const { isAr, setLang, t } = useLang()
  return (
    <div
      dir="ltr"
      role="group"
      aria-label={t.nav.langAria}
      style={{ backgroundColor: '#F3F3F3', borderColor: '#000000' }}
      className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-ink bg-light px-3 py-1 text-xs font-semibold text-ink select-none"
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={!isAr}
        style={{ color: !isAr ? '#000000' : '#5A5A5A' }}
        className="transition-colors"
      >
        EN
      </button>
      <button
        type="button"
        role="switch"
        aria-checked={isAr}
        aria-label={t.nav.langAria}
        onClick={() => setLang(isAr ? 'en' : 'ar')}
        style={{ backgroundColor: isAr ? '#BF1B2C' : '#C4C4C4' }}
        className="relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-200"
      >
        <span
          aria-hidden="true"
          className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform duration-200 ${
            isAr ? 'translate-x-4' : 'translate-x-0'
          }`}
        />
      </button>
      <button
        type="button"
        onClick={() => setLang('ar')}
        aria-pressed={isAr}
        style={{ color: isAr ? '#000000' : '#5A5A5A' }}
        className="transition-colors"
      >
        عربي
      </button>
    </div>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false), [solid, setSolid] = useState(false), { pathname } = useLocation(), navigate = useNavigate()
  const { t } = useLang()
  useEffect(() => { const f = () => setSolid(scrollY > 24); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  const click = (e, id) => { e.preventDefault(); setOpen(false); if (pathname !== '/') { navigate('/'); setTimeout(() => goTo(id), 250) } else goTo(id) }
  const goHome = e => {
    setOpen(false)
    if (pathname === '/') {
      e.preventDefault()
      window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' })
      if (window.location.hash) history.replaceState(null, '', '/')
    }
  }
  const frosted = solid || pathname !== '/'
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-300 ${
          frosted
            ? 'bg-ink border-b border-white/15'
            : 'bg-transparent'
        }`}
      >
        <div className="wrap flex h-16 items-center justify-between gap-6 text-white">
          <Link to="/" onClick={goHome} aria-label={t.nav.homeAria} dir="ltr" className="flex items-center">
            <FinalLogoLight className="h-8 md:h-9" alt="CoreHub ME" />
          </Link>
          <nav className="hidden gap-5 text-[13px] font-semibold text-white/85 xl:flex">
            {t.nav.items.map(([l, id]) => (
              <a key={id} href={'#' + id} onClick={e => click(e, id)} className="transition-colors hover:text-white">{l}</a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <div className="hidden md:block"><LangToggle /></div>
            <a href="#contact" onClick={e => click(e, 'contact')} className="btn btn-crimson hidden !py-2.5 md:inline-flex">{t.nav.cta}</a>
            <button className="text-white transition-colors hover:text-light xl:hidden" onClick={() => setOpen(o => !o)} aria-label={t.nav.menuAria} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
          </div>
        </div>
      </div>
      <AnimatePresence>{open && (
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} className="absolute inset-x-0 top-full h-[100dvh] bg-ink text-white xl:hidden">
          <nav className="wrap flex flex-col pt-6">
            {t.nav.items.map(([l, id]) => (
              <a key={id} href={'#' + id} onClick={e => click(e, id)} className="border-b border-white/15 py-4 font-display text-2xl transition-colors hover:text-light">{l}</a>
            ))}
            <div className="mt-6 flex items-center gap-4">
              <a href="#contact" onClick={e => click(e, 'contact')} className="btn btn-crimson">{t.nav.cta}</a>
              <LangToggle />
            </div>
          </nav>
        </motion.div>
      )}</AnimatePresence>
    </header>
  )
}
