import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { goTo } from './Navbar'
import { useLang } from '../i18n'
import { fadeInUp } from '../utils/motion'

const DEFAULT_THRESHOLDS = [0.05, 0.23, 0.41, 0.59, 0.77, 0.94]

function TimelineNode({
  title,
  desc,
  ctaLabel,
  onCta,
  index,
  threshold,
  progress,
  nodeRef,
  isAr,
  prefersReducedMotion,
}) {
  const isLeft = index % 2 === 0

  const branchStart = threshold
  const branchEnd = Math.min(1, threshold + 0.035)
  const textStart = Math.min(0.97, threshold + 0.012)
  const textEnd = Math.min(1, threshold + 0.065)

  const branchScale = useTransform(progress, [branchStart, branchEnd], [0, 1])
  const branchOpacity = useTransform(progress, [branchStart, Math.min(1, branchStart + 0.008)], [0, 1])
  const textOpacity = useTransform(progress, [textStart, textEnd], [0, 1])
  const xOffset = isLeft ? (isAr ? 20 : -20) : (isAr ? -20 : 20)
  const textX = useTransform(progress, [textStart, textEnd], [xOffset, 0])
  const textY = useTransform(progress, [textStart, textEnd], [10, 0])

  const branchOrigin = isLeft
    ? isAr
      ? 'origin-left'
      : 'origin-right'
    : isAr
      ? 'origin-right'
      : 'origin-left'

  return (
    <div ref={nodeRef} className="relative">
      <div
        className={`relative ps-10 md:w-1/2 md:ps-0 ${
          isLeft
            ? 'md:pe-14 md:text-end'
            : 'md:ms-auto md:ps-14 md:text-start'
        }`}
      >
        {/* Mobile horizontal branch drawn when leading dot reaches this node */}
        <motion.span
          aria-hidden="true"
          style={
            prefersReducedMotion
              ? { backgroundColor: 'rgba(255, 255, 255, 0.45)' }
              : {
                  backgroundColor: 'rgba(255, 255, 255, 0.45)',
                  scaleX: branchScale,
                  opacity: branchOpacity,
                }
          }
          className={`absolute start-2.5 top-4 h-px w-6 md:hidden ${isAr ? 'origin-right' : 'origin-left'}`}
        />

        {/* Desktop horizontal branch drawn when leading dot reaches this node */}
        <motion.span
          aria-hidden="true"
          style={
            prefersReducedMotion
              ? { backgroundColor: 'rgba(255, 255, 255, 0.45)' }
              : {
                  backgroundColor: 'rgba(255, 255, 255, 0.45)',
                  scaleX: branchScale,
                  opacity: branchOpacity,
                }
          }
          className={`hidden md:block absolute top-5 h-px w-10 ${branchOrigin} ${
            isLeft ? 'end-0' : 'start-0'
          }`}
        />

        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { opacity: textOpacity, x: textX, y: textY }
          }
          className="service-row group"
        >
          <h3 className="service-title text-2xl text-white transition-colors duration-200 group-hover:text-crimson md:text-3xl">
            {title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-light opacity-80 md:text-base">
            {desc}
          </p>
          {ctaLabel && (
            <a
              href="#contact"
              onClick={onCta}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white underline underline-offset-4 transition-colors hover:text-light"
            >
              {ctaLabel} {isAr ? '←' : '→'}
            </a>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default function Services() {
  const { t, isAr } = useLang()
  const prefersReducedMotion = useReducedMotion()
  const timelineRef = useRef(null)
  const nodeRefs = useRef([])
  const [thresholds, setThresholds] = useState(DEFAULT_THRESHOLDS)

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 62%', 'end 62%'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    mass: 0.25,
  })
  const dotTop = useTransform(smoothProgress, [0, 1], ['0%', '100%'])

  const nodes = [
    ...t.services.items.map(([title, desc]) => ({ title, desc })),
    {
      title: t.services.ctaTitle,
      desc: t.services.ctaBody,
      ctaLabel: t.services.ctaLink,
      onCta: (e) => {
        e.preventDefault()
        goTo('contact')
      },
    },
  ]

  useLayoutEffect(() => {
    const measure = () => {
      const container = timelineRef.current
      if (!container) return
      const height = container.offsetHeight
      if (!height) return
      const computed = nodes.map((_, i) => {
        const el = nodeRefs.current[i]
        if (!el) return DEFAULT_THRESHOLDS[i] ?? 0.5
        const connectorY = el.offsetTop + 20
        return Math.min(0.95, Math.max(0.03, connectorY / height))
      })
      setThresholds(computed)
    }

    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [isAr, nodes.length])

  useEffect(() => {
    const container = timelineRef.current
    if (!container || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => {
      const height = container.offsetHeight
      if (!height) return
      setThresholds(
        nodes.map((_, i) => {
          const el = nodeRefs.current[i]
          if (!el) return DEFAULT_THRESHOLDS[i] ?? 0.5
          return Math.min(0.95, Math.max(0.03, (el.offsetTop + 20) / height))
        })
      )
    })
    ro.observe(container)
    return () => ro.disconnect()
  }, [nodes.length])

  return (
    <section id="services" className="relative z-10 overflow-x-clip bg-ink py-24 text-white md:py-32">
      <div className="wrap">
        <motion.div {...fadeInUp(0, prefersReducedMotion)} className="mb-4">
          <p className={`text-xs font-semibold text-light ${isAr ? '' : 'uppercase tracking-[0.16em]'}`}>
            {t.nav.items[1][0]}
          </p>
        </motion.div>
        <motion.h2 {...fadeInUp(0.05, prefersReducedMotion)} className="max-w-2xl text-3xl text-white md:text-5xl">
          {t.services.title}
        </motion.h2>
        <motion.p {...fadeInUp(0.1, prefersReducedMotion)} className="mt-4 max-w-lg text-light opacity-80">
          {t.services.subtitle}
        </motion.p>

        {/* Scroll-drawn vertical spine: branches and text stay hidden until the dot reaches them */}
        <div ref={timelineRef} className="relative mt-16 py-8 md:mt-20 md:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 start-2.5 w-px md:start-1/2 md:-translate-x-1/2"
          >
            <motion.div
              style={{ scaleY: prefersReducedMotion ? 1 : smoothProgress }}
              className="h-full w-full origin-top bg-white/85"
            />
            <motion.span
              style={{ top: prefersReducedMotion ? '100%' : dotTop }}
              className="absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-crimson ring-4 ring-black"
            />
          </div>

          <div className="space-y-16 md:space-y-24">
            {nodes.map((node, i) => (
              <TimelineNode
                key={node.title}
                {...node}
                index={i}
                threshold={thresholds[i] ?? DEFAULT_THRESHOLDS[i] ?? 0.5}
                progress={smoothProgress}
                nodeRef={(el) => { nodeRefs.current[i] = el }}
                isAr={isAr}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
