import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import SEO from '../components/SEO'
import { useLang } from '../i18n'
import { fadeInUp } from '../utils/motion'

export default function Legal({ kind = 'privacy', path = '/privacy' }) {
  const { lang, t } = useLang()
  const prefersReducedMotion = useReducedMotion()
  const isAr = lang === 'ar'
  const isTerms = kind === 'terms'
  const title = isTerms ? t.legal.termsTitle : t.legal.privacyTitle
  const bodyLineHeight = isAr ? 2 : 1.75
  const doc = isTerms ? t.legal.terms : t.legal.privacy

  return (
    <article
      dir={isAr ? 'rtl' : 'ltr'}
      className="relative z-10 min-h-[70vh] bg-white text-ink"
    >
      <SEO title={title} path={path} />

      {/* Dark Hero Header */}
      <section className="bg-ink text-white pt-32 pb-20">
        <div className="mx-auto w-full max-w-[880px] px-5 sm:px-10">
          <p className="mb-7 text-sm text-[#BDBDBD]">
            <Link to="/" className="transition-colors hover:text-white">
              {t.legal.homeLabel}
            </Link>
            <span className="mx-1.5">/</span>
            <span>{title}</span>
          </p>

          <div
            className="mb-7 h-[3px] w-16"
            style={{ backgroundColor: '#BF1B2C' }}
          />

          <motion.h1
            {...fadeInUp(0, prefersReducedMotion)}
            className="mb-4 text-4xl leading-[1.15] text-white md:text-[60px]"
            style={{
              fontWeight: 300,
              letterSpacing: isAr ? 0 : '-0.02em',
            }}
          >
            {title}
          </motion.h1>

          <motion.p
            {...fadeInUp(0.08, prefersReducedMotion)}
            className="text-base text-[#BDBDBD]"
          >
            {doc.effectiveDate}
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white pt-8 pb-[120px]">
        <div className="mx-auto w-full max-w-[880px] px-5 sm:px-10">
          {doc.sections.map((section) => (
            <div key={section.num}>
              <h2
                className="mt-14 mb-[18px] flex items-baseline gap-4 text-[24px] leading-[1.35] text-ink md:text-[26px]"
                style={{ fontWeight: 600, letterSpacing: 0 }}
              >
                <span
                  className="shrink-0 text-crimson"
                  style={{ fontWeight: 300, minWidth: '36px' }}
                >
                  {section.num}
                </span>
                <span>{section.title}</span>
              </h2>

              {section.paragraphs?.map((p, idx) => (
                <p
                  key={idx}
                  className="mb-4 text-[17px] text-mute"
                  style={{ lineHeight: bodyLineHeight }}
                >
                  {p}
                </p>
              ))}

              {section.richParagraph && (
                <p
                  className="mb-4 text-[17px] text-mute"
                  style={{ lineHeight: bodyLineHeight }}
                >
                  {section.richParagraph.before}
                  <Link
                    to={section.richParagraph.linkTo}
                    className="underline decoration-[#BF1B2C]/35 underline-offset-4 hover:underline"
                    style={{ color: '#BF1B2C' }}
                  >
                    {section.richParagraph.linkText}
                  </Link>
                  {section.richParagraph.after}
                </p>
              )}

                {section.bullets && (
                  <ul
                    className="mb-[18px] list-disc ps-6 text-[17px] text-mute marker:text-crimson"
                    style={{ lineHeight: bodyLineHeight }}
                  >
                    {section.bullets.map((item, idx) => (
                      <li key={idx} className="mb-1.5">
                        {item.lead && (
                          <strong className="font-semibold text-ink">
                            {item.lead}
                          </strong>
                        )}
                        {item.text}
                      </li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div className="mt-2 mb-5 overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr>
                          {section.table.headers.map((header, idx) => (
                            <th
                              key={idx}
                              className="bg-ink px-[18px] py-[14px] text-start text-[15px] font-semibold text-white"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className="border-b border-[#D9D9D9] px-[18px] py-[14px] align-top text-base leading-[1.6] text-mute"
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.afterParagraphs?.map((p, idx) => (
                  <p
                    key={idx}
                    className="mb-4 text-[17px] text-mute"
                    style={{ lineHeight: bodyLineHeight }}
                  >
                    {p}
                  </p>
                ))}

                {section.contactBox && (
                  <p
                    className="m-0 bg-light px-8 py-7 text-[17px] text-ink"
                    style={{
                      borderInlineStart: '3px solid #BF1B2C',
                      lineHeight: bodyLineHeight,
                    }}
                  >
                    {section.contactBox.company}
                    <br />
                    {section.contactBox.address}
                    <br />
                    {section.contactBox.emailLabel}{' '}
                    <a
                      href={`mailto:${section.contactBox.email}`}
                      className="underline decoration-black/25 underline-offset-4 transition-colors hover:text-crimson"
                    >
                      {section.contactBox.email}
                    </a>
                    <br />
                    {section.contactBox.phoneLabel}{' '}
                    <a
                      href={`tel:${section.contactBox.phone.replace(/\s+/g, '')}`}
                      dir="ltr"
                      className="inline-block underline decoration-black/25 underline-offset-4 transition-colors hover:text-crimson"
                    >
                      {section.contactBox.phone}
                    </a>
                  </p>
                )}
              </div>
            ))}
        </div>
      </section>
    </article>
  )
}
