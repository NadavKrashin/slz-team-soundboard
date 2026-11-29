import type { CSSProperties } from 'react';
import { audio, usePlayback } from '../audio/playback';
import { mystery } from '../config/people';

/** Small round "?" arcade button that plays a random mystery-voice clip. */
export function MysteryButton() {
  const active = usePlayback((s) => s.activeId === mystery.id && (s.phase === 'loading' || s.phase === 'playing'));

  const press = () => {
    audio.play(mystery.id);
    navigator.vibrate?.(14);
  };

  return (
    <button
      type="button"
      className={`mystery${active ? ' is-active' : ''}`}
      style={{ '--c': mystery.color } as CSSProperties}
      aria-label={mystery.name}
      title={mystery.name}
      onPointerDown={(e) => e.button === 0 && press()}
      onClick={(e) => e.detail === 0 && press()}
      onContextMenu={(e) => e.preventDefault()}
    >
      ?
    </button>
  );
}
