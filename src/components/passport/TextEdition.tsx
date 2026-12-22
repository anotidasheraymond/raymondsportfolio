import {
  IDENTITY, VISAS, VENTURES, EARLIER, EDUCATION_LINE, HARDWARE_PROJECT, PROJECT_LINE, SKILL_GROUPS, EXTRA_SHOTS,
  JUNCTION_HOUSE, DFCC_BEFORE_AFTER, BOOTH_DESIGN, CLIENT_EVENTS, DFCC_REFRESH, CLINIC_CREDIT, CLINIC_LINK, CLINIC_POSTS, LINKEDIN,
} from '@/lib/passport'
import { WORKS, STATS, STUDIES, FILMS, REELS, CONTACT, BEST_FIT, SOCIAL, RATINGS } from '@/lib/content'
import { CAMPAIGN_POSTS } from '@/lib/content'
import { caseStudyPath } from '@/lib/site'

/**
 * The whole passport as plain, semantic HTML.
 *
 * The flip book only mounts the pages near the one that is open, and the case files only open on a click,
 * so without this most of the portfolio never reached the page source: search engines, answer engines,
 * link previews and screen readers saw the cover and the first few pages. This section is rendered on the
 * server from the same data the passport draws from, visually hidden (never display:none), and says exactly
 * what the pages say, so it cannot claim more than the site shows. Case studies are summarised here and live
 * in full at their own URLs.
 */

const range = (v: { from: string; until: string }) => `${v.from} to ${v.until}`

export default function TextEdition() {
  const hostfully = WORKS.find((w) => w.id === 'hostfully')!
  const campaignShots = [...(hostfully.shots ?? []), ...EXTRA_SHOTS]
  const independent = WORKS.filter((w) => w.id !== 'hostfully' && w.id !== 'hoard')

  return (
    <article id="text-edition" className="sr-only" aria-label="Raymond Chizanga: full portfolio as text">
      <h2>About Raymond Chizanga</h2>
      <p>{IDENTITY.line}. {IDENTITY.fields.map((f) => `${f.k}: ${f.v}`).join('. ')}.</p>
      {IDENTITY.bio.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}

      <h2>Companies founded</h2>
      {VENTURES.map((v) => (
        <section key={v.id}>
          <h3>{v.org}: {v.title}</h3>
          <p>{v.orgLine}. {range(v)}, {v.place}. {v.category}.</p>
          <ul>{v.remarks.map((r) => <li key={r}>{r}</li>)}</ul>
          <ul>{v.chips.map((c) => <li key={c.k}>{c.k}: {c.v}</li>)}</ul>
          {v.links.length > 0 && <ul>{v.links.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>}
        </section>
      ))}

      <h2>Experience</h2>
      {VISAS.map((v) => (
        <section key={v.id}>
          <h3>{v.title}, {v.org}</h3>
          <p>{v.orgLine}. {range(v)}, {v.place}. {v.category}.</p>
          <ul>{v.remarks.map((r) => <li key={r}>{r}</li>)}</ul>
          {v.links && <ul>{v.links.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>}
        </section>
      ))}

      <h2>Original campaign posts</h2>
      <ul>{CAMPAIGN_POSTS.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>

      <h2>Results at Hostfully</h2>
      <ul>{STATS.map((s) => <li key={s.label}>{s.final} {s.label}</li>)}</ul>
      <p>Review standing across the platforms Raymond managed: {RATINGS.map((r) => `${r.platform} ${r.score} (${r.volume})`).join('; ')}.</p>

      <h2>Case studies</h2>
      {STUDIES.map((s) => (
        <section key={s.id}>
          <h3><a href={caseStudyPath(s.id)}>{s.title}</a></h3>
          <p>{s.sub}</p>
          <ul>{s.meta.map((m) => <li key={m.k}>{m.k}: {m.v}</li>)}</ul>
          {s.stats && <ul>{s.stats.map((st) => <li key={st.platform}>{st.platform}: {st.score}, {st.volume}</li>)}</ul>}
        </section>
      ))}

      <h2>Campaign, video and event work</h2>
      <section>
        <h3>Hostfully campaign creative</h3>
        <p>Social, partner, webinar and lifecycle creative. {hostfully.role}.</p>
        <ul>{hostfully.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
        <p>Pieces: {[...new Set(campaignShots.map((s) => s.caption))].join(', ')}.</p>
      </section>
      <section>
        <h3>Hostfully motion</h3>
        <p>Scripted, edited and animated in Premiere Pro and After Effects for owned channels.</p>
        <ul>
          {FILMS.map((f) => <li key={f.yid}><a href={f.href}>{f.label} on {f.meta}</a></li>)}
          {REELS.map((r) => <li key={r.href}><a href={r.href}>Instagram reel, {r.handle}</a></li>)}
        </ul>
      </section>
      <section>
        <h3>Junction House Getaways customer stories</h3>
        <p>{JUNCTION_HOUSE.people}, {JUNCTION_HOUSE.business}. A vertical interview series filmed and edited for Hostfully’s social channels: {JUNCTION_HOUSE.clips.map((c) => c.title).join('; ')}.</p>
      </section>
      <section>
        <h3>Booth design and client events</h3>
        <p>{BOOTH_DESIGN}</p>
        <p>{CLIENT_EVENTS}</p>
      </section>
      <section>
        <h3>Durham FCC website refresh</h3>
        <p>{DFCC_REFRESH} Live at <a href="https://durhamfcc.org">durhamfcc.org</a>. Pages covered: {DFCC_BEFORE_AFTER.map((s) => s.caption).join(', ')}.</p>
        <p>{CLINIC_CREDIT} <a href={CLINIC_LINK.href}>{CLINIC_LINK.label}</a>. Graphics: {CLINIC_POSTS.map((s) => s.caption).join(', ')}.</p>
      </section>

      <h2>Independent work</h2>
      {independent.map((w) => (
        <section key={w.id}>
          <h3>{w.title}</h3>
          <p>{w.kind}, {w.year}. {w.role}.</p>
          <ul>{w.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
          {w.shots && w.shots.length > 0 && <p>Pieces: {w.shots.map((s) => s.caption).join(', ')}.</p>}
          <ul>{w.specs.map((s) => <li key={s.k}>{s.k}: {s.v}</li>)}</ul>
          {w.links && <ul>{w.links.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>}
        </section>
      ))}
      <section>
        <h3>{PROJECT_LINE.name}</h3>
        <p>{PROJECT_LINE.kind}. {PROJECT_LINE.text}</p>
      </section>
      <section>
        <h3>{HARDWARE_PROJECT.name}</h3>
        <p>{HARDWARE_PROJECT.kind}. {HARDWARE_PROJECT.text}</p>
        <ul>{HARDWARE_PROJECT.specs.map((s) => <li key={s.label}>{s.label}: {s.val}</li>)}</ul>
      </section>

      <h2>Earlier roles</h2>
      <ul>{EARLIER.map((e) => <li key={e.id}>{e.role}, {e.org} ({e.date})</li>)}</ul>

      <h2>Studies and credentials</h2>
      <p>{EDUCATION_LINE.program}, {EDUCATION_LINE.school}, {EDUCATION_LINE.year}, GPA {EDUCATION_LINE.gpa}. {EDUCATION_LINE.credentials}. {EDUCATION_LINE.links.map((l) => <span key={l.href}><a href={l.href}>{l.label}</a> </span>)}</p>

      <h2>Skills</h2>
      <ul>{SKILL_GROUPS.map((g) => <li key={g.k}><strong>{g.k}:</strong> {g.v}</li>)}</ul>

      <h2>Contact Raymond Chizanga</h2>
      <p>Best fit:</p>
      <ul>{BEST_FIT.map((b) => <li key={b}>{b}</li>)}</ul>
      <ul>
        {CONTACT.emails.map((e) => <li key={e}><a href={`mailto:${e}`}>{e}</a></li>)}
        <li><a href={CONTACT.phoneHref}>{CONTACT.phone}</a></li>
        <li>{CONTACT.location}</li>
        <li><a href={LINKEDIN}>LinkedIn</a></li>
        <li><a href={SOCIAL.instagram}>Instagram {SOCIAL.instagramHandle}</a></li>
        <li><a href={SOCIAL.doghairInstagram}>DOGHAIR Technologies on Instagram {SOCIAL.doghairHandle}</a></li>
        <li><a href={SOCIAL.petworkingInstagram}>Petworking on Instagram {SOCIAL.petworkingHandle}</a></li>
        <li><a href={CONTACT.resume}>Resume (PDF)</a></li>
      </ul>
    </article>
  )
}
