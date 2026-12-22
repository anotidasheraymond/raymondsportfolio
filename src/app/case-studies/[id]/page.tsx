import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Space_Grotesk, IBM_Plex_Mono } from 'next/font/google'
import { STUDIES, CONTACT } from '@/lib/content'
import { abs, caseStudyPath, SITE_URL } from '@/lib/site'
import './case.css'

// The case files from the passport, each at its own address: a page a search engine can rank, a link that
// previews properly when shared, and the full write-up in the page source. Same data as the passport's overlay.

const sans = Space_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600', '700'], display: 'swap', variable: '--pp-sans' })
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], display: 'swap', variable: '--pp-mono' })

export const dynamicParams = false

export function generateStaticParams() {
  return STUDIES.map((s) => ({ id: s.id }))
}

const find = (id: string) => STUDIES.find((s) => s.id === id)

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const s = find((await params).id)
  if (!s) return {}
  const description = `${s.sub} A Hostfully case study by Raymond Chizanga: opportunity, strategy, execution and results.`
  const image = abs(s.images[0].src)
  return {
    title: s.title,
    description,
    alternates: { canonical: caseStudyPath(s.id) },
    openGraph: { type: 'article', title: `${s.title} · Raymond Chizanga`, description, url: abs(caseStudyPath(s.id)), siteName: 'Raymond Chizanga', locale: 'en_CA', images: [{ url: image, alt: s.images[0].caption }], authors: [SITE_URL] },
    twitter: { card: 'summary_large_image', title: `${s.title} · Raymond Chizanga`, description, images: [image] },
  }
}

export default async function CaseStudyPage({ params }: { params: Promise<{ id: string }> }) {
  const s = find((await params).id)
  if (!s) notFound()
  const url = abs(caseStudyPath(s.id))

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: s.title,
        description: s.sub,
        url,
        mainEntityOfPage: url,
        inLanguage: 'en-CA',
        image: s.images.map((i) => abs(i.src)),
        author: { '@id': `${SITE_URL}/#person` },
        publisher: { '@id': `${SITE_URL}/#person` },
        about: s.meta.find((m) => m.k === 'Company')?.v === 'Hostfully'
          ? { '@type': 'Organization', name: 'Hostfully', url: 'https://www.hostfully.com' }
          : s.meta.find((m) => m.k === 'Company')?.v,
        keywords: s.skills.join(', '),
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Raymond Chizanga', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: s.title, item: url },
        ],
      },
    ],
  }

  return (
    <main className={`cs ${sans.variable} ${mono.variable}`}>
      <nav className="cs-top" aria-label="Site">
        <Link href="/" className="cs-back">← Raymond Chizanga</Link>
        <a href={CONTACT.resume} download>Resume ↓</a>
      </nav>

      <article className="cs-doc">
        <header className="cs-head">
          <p className="cs-label">Case file · {s.label}</p>
          <h1>{s.title}</h1>
          <p className="cs-sub">{s.sub}</p>
          <dl className="cs-meta">
            {s.meta.map((m) => (
              <div key={m.k}><dt className="cs-label">{m.k}</dt><dd>{m.v}</dd></div>
            ))}
          </dl>
        </header>

        <div className="cs-imgs">
          {s.images.map((im, i) => (
            <figure key={im.src}>
              <Image src={im.src} alt={im.caption} width={800} height={800} sizes="(max-width: 700px) 46vw, 340px" priority={i === 0} />
              <figcaption className="cs-label">{im.caption} · {im.year}</figcaption>
            </figure>
          ))}
        </div>

        {s.stats && (
          <section className="cs-stats" aria-label="Review standing">
            {s.stats.map((st) => (
              <div key={st.platform}><b>{st.score}</b><span>{st.platform}</span><em>{st.volume}</em></div>
            ))}
            {s.statsNote && <p className="cs-label">{s.statsNote}</p>}
          </section>
        )}

        <section className="cs-flow" aria-label={s.figLabel}>
          <p className="cs-label">{s.figLabel}</p>
          <ol>{s.flow.map((f) => <li key={f.n}><span>{f.n}</span>{f.label}</li>)}</ol>
          <p className="cs-label">{s.figNote}</p>
        </section>

        {s.panels.map((p) => (
          <section key={p.label} className="cs-panel">
            <h2>{p.label}</h2>
            <p className="cs-lede">{p.lede}</p>
            {p.groups.map((g, i) => (
              <div key={i}>
                {g.label && <h3>{g.label}</h3>}
                {g.label ? <ul>{g.items.map((it) => <li key={it}>{it}</li>)}</ul> : g.items.map((it) => <p key={it}>{it}</p>)}
              </div>
            ))}
            {p.close && <p className="cs-close">{p.close}</p>}
          </section>
        ))}

        {s.links.length > 0 && (
          <section className="cs-links">
            <h2 className="cs-label">Reference</h2>
            {s.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">{l.label} ↗</a>)}
          </section>
        )}

        <ul className="cs-skills" aria-label="Skills used">
          {s.skills.map((k) => <li key={k}>{k}</li>)}
        </ul>

        <section className="cs-more" aria-label="More case studies">
          <h2 className="cs-label">More case files</h2>
          <ul>
            {STUDIES.filter((x) => x.id !== s.id).map((x) => (
              <li key={x.id}><Link href={caseStudyPath(x.id)}>{x.title}</Link><span>{x.sub}</span></li>
            ))}
          </ul>
        </section>

        <footer className="cs-foot">
          <p>Raymond Chizanga · Founder of DOGHAIR Technologies, Petworking and The Hoard · {CONTACT.location}</p>
          <p>{CONTACT.emails.map((e, i) => <span key={e}>{i > 0 && ' · '}<a href={`mailto:${e}`}>{e}</a></span>)}</p>
        </footer>
      </article>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  )
}
