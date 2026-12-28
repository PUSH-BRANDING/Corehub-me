import { goTo } from './Navbar'
import { useLang } from '../i18n'

function Card({ b, label }) {
  return (
    <article className="border border-black/15 bg-white">
      <div className="flex aspect-[4/3] items-center justify-center bg-light p-4 text-center text-xs font-semibold text-mute">
        {label}
      </div>
      <div className="border-t border-black/15 p-4">
        <h3 className="font-semibold text-ink">{b[0]}</h3>
        <p className="mt-1 text-xs text-mute">{b[1]}</p>
      </div>
    </article>
  )
}

export default function Work() {
  const { t } = useLang()
  return (
    <div className="wrap pb-24 md:pb-32">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {t.brands.items.map((b, i) => (
          <Card key={i} b={b} label={t.brands.placeholderImage} />
        ))}
        <div className="flex flex-col justify-center border border-black/15 bg-light p-6">
          <h3 className="text-lg font-semibold text-ink">{t.brands.moreTitle}</h3>
          <p className="mt-2 text-sm text-mute">{t.brands.moreBody}</p>
          <a
            href="#partner"
            onClick={e => { e.preventDefault(); goTo('partner') }}
            className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-crimson underline decoration-crimson/50 underline-offset-4 transition-colors hover:text-ink"
          >
            {t.brands.moreCta}
          </a>
        </div>
      </div>
    </div>
  )
}
