const captionStyle = {
  fontFamily: 'var(--font-inter)',
  fontSize: '11px',
  letterSpacing: '3px',
  color: 'var(--caramel)',
  textTransform: 'uppercase' as const,
  marginBottom: '20px',
};

export default function Footer() {
  return (
    <footer
      style={{
        background: 'var(--bg-section)',
        borderTop: '1px solid var(--caramel)',
        padding: '80px 8% 40px',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: '48px',
        }}
      >
        <div style={{ maxWidth: '320px' }}>
          <div
            style={{
              fontFamily: 'var(--font-inter)',
              fontSize: '13px',
              fontWeight: 500,
              letterSpacing: '5px',
              color: 'var(--cream)',
            }}
          >
            KOLA NOIR
          </div>
          <p
            style={{
              fontFamily: 'var(--font-inter)',
              fontSize: '14px',
              fontWeight: 300,
              color: 'var(--cream-muted)',
              lineHeight: 1.8,
              marginTop: '16px',
            }}
          >
            Built on spice, not sugar. Poured cold, by hand, in batches small enough to
            count.
          </p>
        </div>

        <div>
          <div style={captionStyle}>Explore</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <a href="#origin" className="footer-link" data-cursor-hover>
              Origin
            </a>
            <a href="#process" className="footer-link" data-cursor-hover>
              Process
            </a>
            <a href="#batch" className="footer-link" data-cursor-hover>
              Batch
            </a>
          </div>
        </div>

        <div>
          <div style={captionStyle}>Contact</div>
          <a href="mailto:hello@kolanoir.com" className="footer-link" data-cursor-hover>
            Press &amp; wholesale — hello@kolanoir.com
          </a>
        </div>
      </div>

      <div
        style={{
          borderTop: '1px solid rgba(197, 123, 44, 0.12)',
          marginTop: '64px',
          paddingTop: '24px',
          textAlign: 'center',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-inter)',
            fontSize: '12px',
            fontWeight: 300,
            color: 'var(--cream-muted)',
          }}
        >
          © 2026 Kola Noir. Darkness, bottled.
        </p>
      </div>
    </footer>
  );
}
