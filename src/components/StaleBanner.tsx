export function StaleBanner() {
  return (
    <div
      role="status"
      style={{
        background: 'rgba(229,84,75,0.12)',
        border: '1px solid var(--elim)',
        borderRadius: '4px',
        color: 'var(--elim)',
        fontSize: '.9rem',
        letterSpacing: '.08em',
        padding: '.55rem 1rem',
        margin: '0 1rem .5rem',
        textAlign: 'center',
      }}
    >
      ⚠ Can’t reach the live data feed right now. Showing the saved final results; we’ll keep retrying.
    </div>
  );
}
