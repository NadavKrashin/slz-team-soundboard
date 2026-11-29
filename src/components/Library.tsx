import { memo, type CSSProperties } from 'react';
import { audio, usePlayback } from '../audio/playback';
import { IMAGE, imageUrl, resolvedPeople } from '../config/layout';
import { wave } from '../config/people';
import { soundsFor } from '../config/sounds';
import type { Person } from '../config/types';
import { WaveIcon } from './WaveIcon';

/** CSS that shows just this person's face, cropped from the board artwork. */
function faceStyle({ region: r, head: h }: Person): CSSProperties {
  const cx = r.x + (h.cx * r.w) / 100;
  const cy = r.y + (h.cy * r.h) / 100;
  const W = ((h.r * 1.3) / 100) * r.w * 2; // a little wider than the face, to keep the hair
  const H = (W * IMAGE.width) / IMAGE.height; // square in pixels
  const X = cx - W / 2;
  const Y = cy - H / 2;
  return {
    backgroundImage: `url("${imageUrl}")`,
    backgroundSize: `${(100 * 100) / W}% ${(100 * 100) / H}%`,
    backgroundPosition: `${(X / (100 - W)) * 100}% ${(Y / (100 - H)) * 100}%`,
  };
}

interface Entry {
  id: number;
  name: string;
  color: string;
  clips: string[];
  face: CSSProperties | null;
  /** The wave voice has no visible name – just its icon. */
  showName: boolean;
}

const entries: Entry[] = [
  ...resolvedPeople.map((p) => ({ id: p.id, name: p.name, color: p.color, clips: p.soundUrls, face: faceStyle(p), showName: true })),
  { ...wave, clips: soundsFor(wave.id), face: null, showName: false },
];

const PersonCard = memo(function PersonCard({ id, name, color, clips, face, showName }: Entry) {
  // Only the card that is playing re-renders while sound plays.
  const now = usePlayback((s) => (s.activeId === id ? `${s.phase}|${s.clip}|${s.duration}|${s.nonce}` : ''));
  const [phase, clip, duration, nonce] = now.split('|');
  const busy = phase === 'loading' || phase === 'playing';

  return (
    <section className={`card${busy ? ' is-playing' : ''}`} style={{ '--c': color } as CSSProperties}>
      <div className="card__head">
        {face ? (
          <span className="card__face" style={face} aria-hidden="true" />
        ) : (
          <span className="card__face card__face--wave" aria-hidden="true">
            <WaveIcon />
          </span>
        )}
        <div className="card__title">
          {showName ? <h2>{name}</h2> : <h2 className="sr-only">{name}</h2>}
          <span>{clips.length === 0 ? 'עוד אין קליפים' : clips.length === 1 ? 'קליף אחד' : `${clips.length} קליפים`}</span>
        </div>
      </div>
      {clips.length > 0 && (
        <div className="card__clips">
          {clips.map((url, i) => {
            const on = busy && clip === url;
            return (
              <button
                key={url}
                type="button"
                className={`pill${on ? ` is-${phase}` : ''}`}
                aria-label={`${name}, קליף ${i + 1}`}
                aria-pressed={on}
                onClick={() => audio.play(id, url)}
              >
                {on && phase === 'playing' && (
                  <span key={nonce} className="pill__fill" style={{ animationDuration: `${duration}s` }} />
                )}
                <span className="pill__label">
                  <span aria-hidden="true">{on ? '■' : '▶'}</span> {i + 1}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
});

/** Every person's clips, each playable on its own. */
export function Library() {
  return (
    <main className="library">
      <div className="library__list">
        {entries.map((e) => (
          <PersonCard key={e.id} {...e} />
        ))}
      </div>
    </main>
  );
}
