import Reveal from '@/components/Reveal';

const notes = [
  {
    percent: '100%',
    name: 'Deep Kola',
    body: 'The backbone — bitter, dark, unmistakably kola nut from first sip to last.',
  },
  {
    percent: '80%',
    name: 'Warm Spice',
    body: 'Cardamom and clove rising slow beneath the surface, never sharp, always present.',
  },
  {
    percent: '65%',
    name: 'Bright Citrus',
    body: 'A thin ribbon of burnt orange peel that lifts the finish and keeps it honest.',
  },
];

export default function TastingNotes() {
  return (
    <section
      id="batch"
      style={{
        background: 'var(--bg-section)',
        padding: '140px 8%',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '32px',
        }}
      >
        {notes.map((note, i) => (
          <Reveal key={note.name} delay={i * 120} style={{ height: '100%' }}>
            <div
              className="flavour-card"
              style={{
                background: 'var(--bg-card)',
                borderRadius: '4px',
                padding: '40px',
                height: '100%',
              }}
            >
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  border: '1px solid var(--caramel)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'var(--font-inter)',
                  fontSize: '13px',
                  color: 'var(--caramel)',
                  marginBottom: '28px',
                }}
              >
                {note.percent}
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-cormorant)',
                  fontSize: '26px',
                  fontWeight: 500,
                  color: 'var(--cream)',
                }}
              >
                {note.name}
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
                {note.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
