'use client';

interface TextOverlayProps {
  progress: number;
}

function rangeOpacity(progress: number, start: number, end: number, fade = 0.03) {
  if (progress < start - fade || progress > end + fade) return 0;
  if (progress < start) return (progress - (start - fade)) / fade;
  if (progress > end) return 1 - (progress - end) / fade;
  return 1;
}

export default function TextOverlay({ progress }: TextOverlayProps) {
  const smallBatchOpacity = rangeOpacity(progress, 0, 0.22);
  const uncappedOpacity = rangeOpacity(progress, 0.3, 0.55);
  const rebornOpacity = rangeOpacity(progress, 0.6, 0.78);
  const ctaOpacity = rangeOpacity(progress, 0.84, 1);

  return (
    <>
      {/* Section 1 — Small Batch */}
      <div
        style={{
          position: 'absolute',
          left: '10%',
          bottom: '15%',
          opacity: smallBatchOpacity,
          pointerEvents: smallBatchOpacity > 0.5 ? 'auto' : 'none',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-inter)',
            fontSize: '11px',
            letterSpacing: '4px',
            color: 'var(--caramel)',
            textTransform: 'uppercase',
          }}
        >
          Small Batch
        </div>
        <h2
          className="gradient-text"
          style={{
            fontFamily: 'var(--font-cormorant)',
            fontSize: 'clamp(40px, 8vw, 84px)',
            fontWeight: 300,
            fontStyle: 'italic',
            lineHeight: 1.0,
            marginTop: '8px',
            whiteSpace: 'pre-line',
          }}
        >
          {'Darkness,\nBottled.'}
        </h2>
        <p
          style={{
            fontFamily: 'var(--font-inter)',
            fontSize: '16px',
            fontWeight: 300,
            color: 'var(--cream-muted)',
            marginTop: '24px',
          }}
        >
          Slow-brewed kola nut. Real spice.
        </p>
      </div>

      {/* Section 2 — Uncapped */}
      <div
        style={{
          position: 'absolute',
          right: '8%',
          top: '18%',
          textAlign: 'right',
          opacity: uncappedOpacity,
          pointerEvents: uncappedOpacity > 0.5 ? 'auto' : 'none',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-inter)',
            fontSize: '11px',
            letterSpacing: '4px',
            color: 'var(--caramel)',
            textTransform: 'uppercase',
          }}
        >
          Uncapped
        </div>
        <h2
          style={{
            fontFamily: 'var(--font-cormorant)',
            fontSize: 'clamp(36px, 7vw, 76px)',
            fontWeight: 400,
            color: 'var(--cream)',
            lineHeight: 1.05,
            marginTop: '8px',
            whiteSpace: 'pre-line',
          }}
        >
          {'Everything\nAt Once.'}
        </h2>
        <p
          style={{
            fontFamily: 'var(--font-inter)',
            fontSize: '16px',
            fontWeight: 300,
            color: 'var(--cream-muted)',
            marginTop: '24px',
          }}
        >
          Spice, citrus, cane. Nothing hidden.
        </p>
      </div>

      {/* Section 3 — Reborn */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
          opacity: rebornOpacity,
          pointerEvents: rebornOpacity > 0.5 ? 'auto' : 'none',
          width: '100%',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-inter)',
            fontSize: '11px',
            letterSpacing: '4px',
            color: 'var(--caramel)',
            textTransform: 'uppercase',
          }}
        >
          The Pour
        </div>
        <h2
          style={{
            fontFamily: 'var(--font-cormorant)',
            fontSize: 'clamp(44px, 9vw, 92px)',
            fontWeight: 300,
            fontStyle: 'italic',
            lineHeight: 1.05,
            marginTop: '8px',
            whiteSpace: 'pre-line',
            background: 'linear-gradient(135deg, #C57B2C 0%, #E6A65C 50%, #F5EBDD 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          {'Sealed Cold.\nBorn to Pour.'}
        </h2>
        <p
          style={{
            fontFamily: 'var(--font-inter)',
            fontSize: '16px',
            fontWeight: 300,
            color: 'var(--cream-muted)',
            marginTop: '24px',
          }}
        >
          Every bottle poured by hand.
        </p>
      </div>

      {/* Section 4 — CTA */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
          opacity: ctaOpacity,
          pointerEvents: ctaOpacity > 0.5 ? 'auto' : 'none',
          width: '100%',
        }}
      >
        <h2
          style={{
            fontFamily: 'var(--font-cormorant)',
            fontSize: 'clamp(48px, 9.5vw, 96px)',
            fontWeight: 300,
            color: 'var(--cream)',
          }}
        >
          Taste the Dark.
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
          Small batches. Poured cold.
        </p>
        <a
          href="#order"
          data-cursor-hover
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
            transition: 'transform 0.3s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.03)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        >
          Find a Bottle →
        </a>
        <div>
          <a
            href="#origin"
            data-cursor-hover
            style={{
              display: 'inline-block',
              fontFamily: 'var(--font-inter)',
              fontSize: '13px',
              color: 'var(--caramel)',
              marginTop: '20px',
            }}
          >
            See the Ingredients
          </a>
        </div>
      </div>
    </>
  );
}
