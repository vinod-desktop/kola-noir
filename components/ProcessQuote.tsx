import Reveal from '@/components/Reveal';

export default function ProcessQuote() {
  return (
    <section
      id="process"
      style={{
        background: 'var(--bg-deep)',
        padding: '180px 8%',
        textAlign: 'center',
      }}
    >
      <Reveal>
        <p
          style={{
            fontFamily: 'var(--font-cormorant)',
            fontSize: 'clamp(28px, 5vw, 52px)',
            fontStyle: 'italic',
            fontWeight: 400,
            color: 'var(--cream)',
            lineHeight: 1.3,
            whiteSpace: 'pre-line',
          }}
        >
          {'Brewed slow. Poured cold.\nNothing synthetic.'}
        </p>
        <div
          style={{
            width: '60px',
            height: '1px',
            background: 'var(--caramel)',
            margin: '48px auto 0',
          }}
        />
      </Reveal>
    </section>
  );
}
