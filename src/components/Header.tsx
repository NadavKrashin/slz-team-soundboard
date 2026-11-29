import { MysteryButton } from './MysteryButton';

export type View = 'board' | 'library';

/** Title bar: mystery-voice button on the left, page switch on the right. */
export function Header({ view }: { view: View }) {
  return (
    <header className="header">
      <h1 className="header__title">החד״ס רועש מדי</h1>
      <MysteryButton />
      {view === 'board' ? (
        <a className="nav-btn" href="#library" aria-label="כל הקולות" title="כל הקולות">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 6h11M9 12h11M9 18h11" />
            <circle cx="4.5" cy="6" r="1.4" />
            <circle cx="4.5" cy="12" r="1.4" />
            <circle cx="4.5" cy="18" r="1.4" />
          </svg>
        </a>
      ) : (
        <a className="nav-btn" href="#" aria-label="חזרה ללוח" title="חזרה ללוח">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </a>
      )}
    </header>
  );
}
