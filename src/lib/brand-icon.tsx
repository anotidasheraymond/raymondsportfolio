import { LETTERING } from '@/components/passport/coin-lettering'

/** The passport cover's crest, at any size: oxblood board, foil double ring, the RC monogram. */
export function BrandIcon({ size }: { size: number }) {
  const foil = '#d6b27a'
  const { viewBox: [x, y, w, h], d } = LETTERING.RC
  const mono = size * 0.34
  return (
    <div style={{ width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#4a1d1d' }}>
      <div style={{ width: size * 0.82, height: size * 0.82, borderRadius: 9999, border: `${Math.max(2, size * 0.014)}px solid ${foil}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: size * 0.72, height: size * 0.72, borderRadius: 9999, border: `${Math.max(1, size * 0.006)}px solid ${foil}aa`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width={(mono * w) / h} height={mono} viewBox={`${x} ${y} ${w} ${h}`}>
            <path d={d} fill={foil} />
          </svg>
        </div>
      </div>
    </div>
  )
}
