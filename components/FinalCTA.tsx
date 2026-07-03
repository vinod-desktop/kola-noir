import Reveal from '@/components/Reveal';

export default function FinalCTA() {
  return (
    <section
      id="order"
      style={{
        background: 'linear-gradient(180deg, #140A05, #0A0503)',
        padding: '180px 8%',
        textAlign: 'center',
      }}
    >
      <Reveal>
        <div
          style={{
            fontFamily: 'var(--font-inter)',
            fontSize: '11px',
            letterSpacing: '4px',
            color: 'var(--caramel)',
            textTransform: 'uppercase',
          }}
        >
          The Last Pour
        </div>
        <p
          style={{
            fontFamily: 'var(--font-inter)',
            fontSize: '16px',
            fontWeight: 300,
            color: 'var(--cream-muted)',
            lineHeight: 1.9,
            maxWidth: '640px',
            margin: '24px auto 0',
          }}
        >
          Most colas hide behind sugar. Kola Noir is built the other way around — a
          spice blend drawn slow from cardamom, clove, and burnt orange peel over kola
          nut, with just enough unrefined cane to carry the weight. Nothing you
          can&apos;t pronounce. Nothing you&apos;ll mistake for anything else.
        </p>
        <h2
          style={{
            fontFamily: 'var(--font-cormorant)',
            fontSize: 'clamp(48px, 8vw, 88px)',
            fontWeight: 300,
            color: 'var(--cream)',
            marginTop: '56px',
          }}
        >
          Bring the Dark Home.
        </h2>
        <p
          style={{
            fontFamily: 'var(--font-inter)',
            fontSize: '15px',
            fontWeight: 300,
            color: 'var(--cream-muted)',
            marginTop: '16px',
          }}
        >
          We brew in small runs and pour every bottle by hand. When a batch is ready,
          it ships cold to your door.
        </p>
        <a
          href="#order"
          data-cursor-hover
          className="final-cta-button"
          style={{
            display: 'inline-block',
            fontFamily: 'var(--font-inter)',
            fontSize: '13px',
            fontWeight: 500,
            letterSpacing: '3px',
            textTransform: 'uppercase',
            background: 'linear-gradient(135deg, #C57B2C, #E6A65C)',
            color: 'var(--bg-deep)',
            padding: '18px 52px',
            borderRadius: 0,
            border: 'none',
            marginTop: '36px',
            cursor: 'pointer',
            boxShadow: '0 0 50px rgba(197, 123, 44, 0.4)',
          }}
        >
          Order Kola Noir →
        </a>
      </Reveal>
    </section>
  );
}
