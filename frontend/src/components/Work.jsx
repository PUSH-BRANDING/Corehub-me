import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { goTo } from './Navbar'
import { useLang } from '../i18n'
import { fadeInUp } from '../utils/motion'
import lightingPoster from '../assets/brands/poster-lighting.jpg'
import furniturePoster from '../assets/brands/poster-furniture.jpg'
import materialsPoster from '../assets/brands/poster-materials.jpg'
import hospitalityPoster from '../assets/brands/poster-hospitality.jpg'

const CARD_IMAGES = [lightingPoster, furniturePoster, materialsPoster, hospitalityPoster]

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v))
const ease = (t) => {
  const c = clamp(t)
  return c < 0.5 ? 4 * c ** 3 : 1 - 4 * (1 - c) ** 3
}

export default function Work() {
  const { t, isAr } = useLang()
  const prefersReducedMotion = useReducedMotion()
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const rowRef = useRef(null)
  const colRefs = useRef([])
  const hazeRefs = useRef([])
  const photoRefs = useRef([])
  const titleRefs = useRef([])
  const textRefs = useRef([])
  const tagsRefs = useRef([])
  const spillRefs = useRef([])
  const [roomHeight, setRoomHeight] = useState(0)
  const [stickyTop, setStickyTop] = useState(72)

  const cards = [
    ...t.brands.cards.map((card, i) => ({
      ...card,
      src: CARD_IMAGES[i],
      isCtaCard: false,
    })),
    {
      title: t.brands.moreTitle,
      subtitle: t.nav.items[5]?.[0] || '',
      description: t.brands.moreBody,
      tags: t.brands.moreTags,
      cta: t.brands.moreCta,
      src: CARD_IMAGES[3],
      isCtaCard: true,
    },
  ]

  const count = cards.length
  const wide = Math.min(0.6, 0.36 + 0.04 * count) // 0.52 for 4 cards
  const rest = 1 / count // 0.25 for 4 cards
  const slim = (1 - wide) / (count - 1) // 0.16 for 4 cards
  const hold = 0.4
  const total = hold + count * (1 + hold)
  const at = (k) => hold + k * (1 + hold)

  const widthFor = (i, k) => (k >= count ? rest : i === k ? wide : slim)
  const leftFor = (i, k) => {
    let x = 0
    for (let j = 0; j < i; j++) x += widthFor(j, k)
    return x
  }
  const isNarrow = (i, k) => k < count && i !== k
  const isOpen = (i, k) => k < count && i === k

  const valAt = (time, start, duration, state) => {
    let v = state(0)
    for (let k = 0; k < count; k++) {
      const s = start(k)
      if (time >= s) {
        v = state(k) + (state(k + 1) - state(k)) * ease((time - s) / duration)
      }
    }
    return v
  }

  const jumpToCard = (idx) => {
    if (typeof window === 'undefined' || window.innerWidth < 1024 || prefersReducedMotion) return
    const section = sectionRef.current
    if (!section) return
    const padTop = parseFloat(getComputedStyle(section).paddingTop) || 0
    const from = Math.round(window.scrollY + section.getBoundingClientRect().top + padTop - stickyTop)
    const room = Math.round(window.innerHeight * 0.65 * count)
    const targetScroll = from + (at(idx) / total) * room
    window.__lenis ? window.__lenis.scrollTo(targetScroll) : window.scrollTo({ top: targetScroll, behavior: 'smooth' })
  }

  useLayoutEffect(() => {
    const clearInline = () => {
      for (let i = 0; i < count; i++) {
        const nodes = [
          colRefs.current[i],
          hazeRefs.current[i],
          photoRefs.current[i],
          titleRefs.current[i],
          textRefs.current[i],
          tagsRefs.current[i],
          spillRefs.current[i],
        ]
        nodes.forEach((n) => {
          if (!n) return
          n.style.removeProperty('translate')
          n.style.removeProperty('rotate')
          n.style.removeProperty('opacity')
          n.style.removeProperty('clip-path')
        })
      }
    }

    if (prefersReducedMotion) {
      clearInline()
      setRoomHeight(0)
      return
    }

    const desktopMQ = window.matchMedia('(min-width: 1024px)')
    let geo = null
    let from = 0
    let room = 1
    let rafId = 0

    const render = () => {
      if (!geo) return
      const tProg = total * clamp((window.scrollY - from) / (room || 1))
      const rtl = isAr

      for (let i = 0; i < count; i++) {
        const col = colRefs.current[i]
        const haze = hazeRefs.current[i]
        const titleEl = titleRefs.current[i]
        const spill = spillRefs.current[i]
        const contentNodes = [photoRefs.current[i], textRefs.current[i], tagsRefs.current[i]]

        if (!col || !titleEl) continue

        const dx = (k) => {
          if (k >= count) return 0
          if (rtl) {
            return geo.width * (1 - leftFor(i, k)) - geo.colWidth - geo.lefts[i]
          }
          return leftFor(i, k) * geo.width - geo.lefts[i]
        }

        col.style.translate = `${valAt(tProg, at, 1, dx)}px`

        const shown = valAt(
          tProg,
          (k) => (isNarrow(i, k + 1) ? at(k) : at(k) + 0.58),
          0.42,
          (k) => (isNarrow(i, k) ? 0 : 1)
        )
        contentNodes.forEach((node) => {
          if (node) node.style.opacity = String(shown)
        })

        if (haze) {
          haze.style.opacity = String(valAt(tProg, (k) => at(k) + 0.2, 0.6, (k) => (isNarrow(i, k) ? 1 : 0)))
        }

        const standing = valAt(tProg, (k) => at(k) + 0.1, 0.8, (k) => (isNarrow(i, k) ? 1 : 0))
        titleEl.style.translate = `0px ${standing * geo.stands[i]}px`
        titleEl.style.rotate = `${standing * (rtl ? 90 : -90)}deg`

        if (spill) {
          const shut = valAt(tProg, (k) => at(k) + 0.05, 0.9, (k) => (isOpen(i, k) ? 0 : 100))
          spill.style.clipPath = rtl
            ? `inset(0% 0% 0% ${shut}% round 10px)`
            : `inset(0% ${shut}% 0% 0% round 10px)`
        }
      }
    }

    const measure = () => {
      const section = sectionRef.current
      const stage = stageRef.current
      const row = rowRef.current
      if (!section || !stage || !row) return

      clearInline()

      if (!desktopMQ.matches) {
        geo = null
        setRoomHeight(0)
        return
      }

      const lefts = colRefs.current.slice(0, count).map((col) => (col ? col.offsetLeft : 0))
      const stands = colRefs.current.slice(0, count).map((col, i) => {
        const titleEl = titleRefs.current[i]
        if (!col || !titleEl) return 0
        return Math.max(0, col.clientHeight - 24 - titleEl.offsetTop)
      })
      const colWidth = colRefs.current[0]?.offsetWidth || row.clientWidth * rest
      geo = { width: row.clientWidth, colWidth, lefts, stands }

      const stageH = stage.offsetHeight
      const top = stageH > window.innerHeight - 88 ? 72 : Math.max(72, Math.round((window.innerHeight - stageH) / 2))
      const padTop = parseFloat(getComputedStyle(section).paddingTop) || 0
      from = Math.round(window.scrollY + section.getBoundingClientRect().top + padTop - top)
      room = Math.round(window.innerHeight * 0.65 * count)
      setStickyTop(top)
      setRoomHeight(room)

      render()
    }

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(render)
    }

    const initRaf = requestAnimationFrame(measure)
    let ro
    if (typeof ResizeObserver !== 'undefined' && rowRef.current) {
      ro = new ResizeObserver(() => measure())
      ro.observe(rowRef.current)
    }
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => measure())
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', measure)
    if (desktopMQ.addEventListener) desktopMQ.addEventListener('change', measure)

    return () => {
      cancelAnimationFrame(initRaf)
      if (rafId) cancelAnimationFrame(rafId)
      if (ro) ro.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', measure)
      if (desktopMQ.removeEventListener) desktopMQ.removeEventListener('change', measure)
      clearInline()
    }
  }, [count, isAr, prefersReducedMotion, rest, slim, total, wide])

  return (
    <section
      id="brands"
      ref={sectionRef}
      dir={isAr ? 'rtl' : 'ltr'}
      className={`relative z-10 bg-white pt-20 pb-20 text-ink md:pt-28 md:pb-24 ${
        prefersReducedMotion ? '' : 'brands-section--live'
      }`}
    >
      <div
        ref={stageRef}
        style={{ top: `${stickyTop}px`, '--brands-top': `${stickyTop}px` }}
        className="wrap brands-stage"
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <motion.div {...fadeInUp(0, prefersReducedMotion)} className="mb-3">
              <p className={`text-xs font-semibold text-crimson ${isAr ? '' : 'uppercase tracking-[0.16em]'}`}>
                {t.nav.items[2][0]}
              </p>
            </motion.div>
            <motion.h2 {...fadeInUp(0.05, prefersReducedMotion)} className="max-w-2xl text-3xl text-ink md:text-5xl">
              {t.brands.title}
            </motion.h2>
            <motion.p {...fadeInUp(0.1, prefersReducedMotion)} className="mt-3 max-w-lg text-mute">
              {t.brands.subtitle}
            </motion.p>
          </div>
          <motion.a
            {...fadeInUp(0.15, prefersReducedMotion)}
            href="#contact"
            onClick={(e) => { e.preventDefault(); goTo('contact') }}
            className="btn btn-line self-start"
          >
            {t.brands.enquireCta}
          </motion.a>
        </div>

        <div ref={rowRef} key={isAr ? 'ar' : 'en'} dir={isAr ? 'rtl' : 'ltr'} className="brands-row">
          {cards.map((card, i) => (
            <article
              key={i}
              ref={(el) => { colRefs.current[i] = el }}
              onClick={() => jumpToCard(i)}
              className="brands-col lg:cursor-pointer"
            >
              <span
                ref={(el) => { hazeRefs.current[i] = el }}
                className="brands-col__haze"
                aria-hidden="true"
              />
              <figure
                ref={(el) => { photoRefs.current[i] = el }}
                className="brands-col__photo"
              >
                <img
                  src={card.src}
                  alt={card.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </figure>
              <div className="brands-col__body">
                <h3
                  ref={(el) => { titleRefs.current[i] = el }}
                  style={{ transformOrigin: isAr ? '100% 0' : '0 0' }}
                  className="brands-col__title self-start whitespace-nowrap text-xl font-semibold text-ink lg:whitespace-normal"
                >
                  {card.title}
                </h3>
                <div
                  ref={(el) => { textRefs.current[i] = el }}
                  className="mt-2.5 text-sm leading-relaxed text-mute"
                >
                  <p>{card.description}</p>
                  {card.isCtaCard && (
                    <a
                      href="#partner"
                      onClick={(e) => {
                        e.stopPropagation()
                        e.preventDefault()
                        goTo('partner')
                      }}
                      className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-crimson underline decoration-crimson/50 underline-offset-4 transition-colors hover:text-ink"
                    >
                      {card.cta} {isAr ? '←' : '→'}
                    </a>
                  )}
                </div>
                <ul
                  ref={(el) => { tagsRefs.current[i] = el }}
                  className="mt-auto flex flex-wrap gap-1.5 pt-4"
                >
                  {card.tags.map((tag) => (
                    <li
                      key={tag}
                      className="border border-black/15 bg-light px-2.5 py-1 text-[11px] font-semibold text-ink"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
              {!prefersReducedMotion && (
                <div
                  ref={(el) => { spillRefs.current[i] = el }}
                  className="brands-spill"
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: '18px',
                    bottom: '22px',
                    left: isAr ? 'auto' : '100%',
                    right: isAr ? '100%' : 'auto',
                    width: `calc(${((wide - rest) / rest) * 100}% - 18px)`,
                    zIndex: 5,
                    overflow: 'hidden',
                    borderRadius: '10px',
                    pointerEvents: 'none',
                  }}
                >
                  <img
                    src={card.src}
                    alt=""
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '62% 50%', display: 'block' }}
                  />
                </div>
              )}
            </article>
          ))}
        </div>
      </div>

      {!prefersReducedMotion && roomHeight > 0 && (
        <div aria-hidden="true" style={{ height: `${roomHeight}px` }} />
      )}
    </section>
  )
}
