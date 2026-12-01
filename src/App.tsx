import { useEffect, useState } from 'react';
import { Announcer } from './components/Announcer';
import { Header, type View } from './components/Header';
import { Library } from './components/Library';
import { Stage } from './components/Stage';

// A plain #hash keeps the phone's back button working and needs no server setup.
const currentView = (): View => (location.hash === '#library' ? 'library' : 'board');

// Always open on the board, even when the phone reopens the last address (…#library).
if (location.hash) history.replaceState(null, '', location.pathname + location.search);

export default function App() {
  const [view, setView] = useState(currentView);

  useEffect(() => {
    const onHash = () => setView(currentView());
    addEventListener('hashchange', onHash);
    return () => removeEventListener('hashchange', onHash);
  }, []);

  return (
    <div className="app">
      <Header view={view} />
      {/* The board stays mounted, so coming back is instant and the intro doesn't replay. */}
      <main className="stage-area" hidden={view !== 'board'}>
        <Stage />
      </main>
      {view === 'library' && <Library />}
      <Announcer />
    </div>
  );
}
