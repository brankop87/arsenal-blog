import { coverBackground, type Cover } from '@/lib/cover'

type Props = { cover: Cover; variant: 'hero' | 'card' | 'compact' }

// hero: vrh teksta i velika kartica, card: obicna kartica, compact: mala kartica sa strane.
export default function DesignedCover({ cover, variant }: Props) {
  return (
    <div className={`designed-cover designed-cover-${variant}`} role="img" aria-label={cover.label} style={{ background: coverBackground(cover) }}>
      {cover.kind === 'match' ? (
        <>
          {variant === 'hero' && (
            <div className="dc-meta">
              <span>{cover.competition}</span>
              <span style={{ color: cover.ink }}>{cover.date}</span>
            </div>
          )}
          <div className="dc-sides">
            {[{ ...cover.arsenal, ink: '#fff', note: '' }, { ...cover.opponent, ink: cover.ink, note: cover.note }].map((side) => (
              <div key={side.name} className="dc-side" style={{ color: side.ink }}>
                {variant !== 'compact' && <div className={side.score ? 'dc-name' : 'dc-name dc-name-big'}>{side.name}</div>}
                {(side.score || variant === 'compact') && <div className="dc-score">{side.score || side.name.slice(0, 1)}</div>}
                {variant !== 'compact' && side.goals && <div className="dc-goals">{side.goals}</div>}
                {variant === 'hero' && side.note && <div className="dc-goals">{side.note}</div>}
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="dc-text">
          <div className="dc-big">{cover.big}</div>
          {variant !== 'compact' && <div className="dc-small">{cover.small}</div>}
        </div>
      )}
    </div>
  )
}
