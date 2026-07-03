import Reveal from '@/components/Reveal';

const columns = [
  {
    label: 'Kola Nut',
    heading: 'Deep Origin',
    body: 'Harvested from the same groves for three generations, roasted slow to draw out the bitterness we build everything around.',
    icon: (
      <path d="M12 2C9 6 6 9 6 13a6 6 0 0 0 12 0c0-4-3-7-6-11z" />
    ),
  },
  {
    label: 'Real Spice',
    heading: 'Warm Botanicals',
    body: 'Cardamom, clove, and burnt orange peel steeped in small copper vats — no extracts, no shortcuts.',
    icon: (
      <path d="M12 2v20M5 8h14M7 16h10" />
    ),
  },
  {
    label: 'Cane Sugar',
    heading: 'Slow Sweetness',
    body: 'Unrefined cane, dissolved cold, folded in last so the spice stays forward and the finish stays clean.',
    icon: (
      <path d="M4 4h16v6H4zM8 10v10M16 10v10M4 20h16" />
    ),
  },
];

export default function OriginSection() {
  return (
    <section
      id="origin"
      style={{
        background: 'var(--bg-section)',
        padding: '140px 8%',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '0',
        }}
      >
        {columns.map((col, i) => (
          <Reveal
            key={col.label}
            delay={i * 120}
            style={{
              padding: '0 40px',
              position: 'relative',
            }}
          >
            {i > 0 && <span className="origin-divider" />}
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--caramel)"
              strokeWidth="1.2"
              style={{ marginBottom: '24px' }}
            >
              {col.icon}
            </svg>
            <div
              style={{
                fontFamily: 'var(--font-inter)',
                fontSize: '11px',
                letterSpacing: '3px',
                color: 'var(--caramel)',
                textTransform: 'uppercase',
              }}
            >
              {col.label}
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-cormorant)',
                fontSize: '26px',
                fontWeight: 500,
                color: 'var(--cream)',
                marginTop: '12px',
              }}
            >
              {col.heading}
            </h3>
            <p
              style={{
                fontFamily: 'var(--font-inter)',
                fontSize: '15px',
                fontWeight: 300,
                color: 'var(--cream-muted)',
                marginTop: '16px',
                lineHeight: 1.9,
              }}
            >
              {col.body}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
