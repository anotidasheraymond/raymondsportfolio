'use client'

import Image from 'next/image'
import { useState } from 'react'
import BeforeAfterCarousel from './BeforeAfterCarousel'
import { CLINIC_CREDIT, CLINIC_LINK, CLINIC_POSTS, DFCC_REFRESH } from '@/lib/passport'

/** Durham FCC annex: the website before and after, or the legal clinic's social graphics. */
export default function DfccWork({ onOpen }: { onOpen: (src: string, caption: string) => void }) {
  const [tab, setTab] = useState<'site' | 'clinic'>('site')
  const clinic = tab === 'clinic'
  const link = clinic ? CLINIC_LINK : { label: 'Visit the live site: durhamfcc.org', href: 'https://durhamfcc.org' }
  return (
    <>
      <div className="pp-annex-title">
        <h3>{clinic ? 'Legal clinic campaign' : 'Website refresh'}</h3>
        <p>{clinic ? CLINIC_CREDIT : `${DFCC_REFRESH} Tap a slide to see it full screen.`}</p>
      </div>
      <div className="pp-dfcc-tabs">
        <button type="button" className="pp-bac-nav-btn" aria-pressed={!clinic} onClick={() => setTab('site')}>Website</button>
        <button type="button" className="pp-bac-nav-btn" aria-pressed={clinic} onClick={() => setTab('clinic')}>Legal clinic graphics</button>
      </div>
      <div className="pp-vlinks">
        <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>
      </div>
      {clinic ? (
        <div className="pp-clinic">
          {CLINIC_POSTS.map((s) => (
            <button key={s.src} className="pp-thumb" onClick={() => onOpen(s.src, `Culture and Care Legal Clinic · ${s.caption}`)} aria-label={`View ${s.caption}`}>
              <Image src={s.src} alt={`Culture and Care Legal Clinic graphic: ${s.caption}`} fill unoptimized style={{ objectFit: 'cover' }} />
            </button>
          ))}
        </div>
      ) : (
        <BeforeAfterCarousel onOpen={onOpen} />
      )}
    </>
  )
}
