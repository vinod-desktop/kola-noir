'use client';

import { useEffect, useState } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let rafId: number | null = null;

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 100);
        rafId = null;
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '24px 5%',
        background: scrolled ? 'rgba(10,5,3,0.88)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        transition: 'background 0.3s ease, backdrop-filter 0.3s ease',
      }}
    >
      <div
        className="whitespace-nowrap tracking-[2px] md:tracking-[5px]"
        style={{
          fontFamily: 'var(--font-inter)',
          fontSize: '13px',
          fontWeight: 500,
          color: 'var(--cream)',
        }}
      >
        KOLA NOIR
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
        {['Origin', 'Process', 'Batch'].map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            data-cursor-hover
            className="nav-link hidden md:inline-block"
            style={{
              fontFamily: 'var(--font-inter)',
              fontSize: '12px',
              letterSpacing: '2px',
              color: 'var(--cream-muted)',
              transition: 'color 0.3s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--caramel)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--cream-muted)')}
          >
            {link}
          </a>
        ))}

        <a
          href="#order"
          data-cursor-hover
          className="whitespace-nowrap px-3 md:px-[22px]"
          style={{
            fontFamily: 'var(--font-inter)',
            fontSize: '12px',
            letterSpacing: '2px',
            color: 'var(--caramel)',
            border: '1px solid var(--caramel)',
            paddingTop: '8px',
            paddingBottom: '8px',
            borderRadius: '2px',
            transition: 'background 0.3s ease, color 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'var(--caramel)';
            e.currentTarget.style.color = 'var(--bg-deep)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.color = 'var(--caramel)';
          }}
        >
          ORDER
        </a>
      </div>
    </nav>
  );
}
