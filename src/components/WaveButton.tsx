import type { CSSProperties } from 'react';
import { audio, usePlayback } from '../audio/playback';
import { wave } from '../config/people';
import { WaveIcon } from './WaveIcon';

/** Small round arcade button with a wave icon that plays a random clip of the extra voice. */
export function WaveButton() {
  const active = usePlayback((s) => s.activeId === wave.id && (s.phase === 'loading' || s.phase === 'playing'));

  const press = () => {
    audio.play(wave.id);
    navigator.vibrate?.(14);
  };

  return (
    <button
      type="button"
      className={`wave-btn${active ? ' is-active' : ''}`}
      style={{ '--c': wave.color } as CSSProperties}
      aria-label={wave.name}
      onPointerDown={(e) => e.button === 0 && press()}
      onClick={(e) => e.detail === 0 && press()}
      onContextMenu={(e) => e.preventDefault()}
    >
      <WaveIcon />
    </button>
  );
}
