import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Photo credits',
  robots: { index: false },
}

/**
 * Most photos on this site are the Inglenook's own. A few atmosphere shots are
 * from Unsplash (free to use under the Unsplash License); credit is given here.
 */
const STOCK = [
  { file: 'Terrier at a café table', by: 'Daniel Brunsteiner', handle: 'medanielb' },
  { file: 'Powis Castle', by: 'Marian Florinel Condruz', handle: 'gottapics' },
  { file: 'Fairy lights in a window', by: 'laura adai', handle: 'lauraadaiphoto' },
  { file: 'Country road through a valley', by: 'Michael Hamments', handle: '35mmtodgt' },
  { file: 'Rolling green hills', by: 'Mitchell Orr', handle: 'mitchorr' },
]

export default function CreditsPage() {
  return (
    <section className="bg-cream-50 py-20">
      <div className="container-x max-w-3xl">
        <h1 className="text-5xl">Photo credits</h1>
        <p className="mt-6 text-lg text-ink-soft">
          Photos of the café, our food, our team and our community work are our own. A few extra atmosphere photos come
          from these photographers on Unsplash. Thank you!
        </p>
        <ul className="mt-8 divide-y divide-ink/10 rounded-[var(--radius-card)] bg-cream-100 px-6">
          {STOCK.map((s) => (
            <li key={s.file} className="flex flex-col justify-between gap-1 py-4 sm:flex-row">
              <span>{s.file}</span>
              <a
                href={`https://unsplash.com/@${s.handle}?utm_source=inglenook&utm_medium=referral`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-forest-700 hover:underline"
              >
                {s.by} on Unsplash
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-ink-muted">
          Logo lettering set in Bricolage Grotesque and Instrument Serif (SIL Open Font License).
        </p>
      </div>
    </section>
  )
}
