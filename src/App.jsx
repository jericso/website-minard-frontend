import MinardMap from './MinardMap.jsx';

export default function App() {
  return (
    <main
      style={{
        // Full width, so the map scrolls in its own box instead of widening the page.
        width: '100%',
        maxWidth: 992,
        boxSizing: 'border-box',
        margin: '0 auto',
        padding: '24px 16px',
      }}
    >
      <h1>
        Minard's march in <em>War and Peace</em>
      </h1>
      <p>
        Napoleon's army, 1812, after Charles Minard's chart: the band is as
        thick as the army is large. Pick a city to see which scenes of the novel
        happen there, then search your passages.
      </p>
      <MinardMap
        endpoint={import.meta.env.VITE_PASSAGES_URL || '/api/passages'}
      />
      <footer className="copyright-footer">
        &copy; Copyright {new Date().getFullYear()} Prolegoma.com
      </footer>
    </main>
  );
}