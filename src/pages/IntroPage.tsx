import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const menuItems = [
  { n: '00', label: 'Açılış' },
  { n: '01', label: 'Akıllı Şehir Yaklaşımımız' },
  { n: '02', label: 'Akıllı Şehircilik Vizyonu' },
  { n: '03', label: 'Bursa Veri Mimarisi' },
  { n: '04', label: 'Katman Mimarisi' },
  { n: '05', label: 'Akıllı Şehir Referans Mimarisi' },
  { n: '06', label: 'Sunum Katmanı' },
  { n: '07', label: 'Talepler' },
  { n: '08', label: 'Tahmini Proje Bütçesi' },
];

export default function IntroPage() {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  function handleEnter() {
    setExiting(true);
    setTimeout(() => navigate('/dashboard'), 600);
  }

  return (
    <div style={{
      width: '100vw', height: '100vh',
      background: '#08111f',
      display: 'flex',
      overflow: 'hidden',
      opacity: exiting ? 0 : 1,
      transition: 'opacity 0.6s ease',
    }}>
      {/* ── Left sidebar ─────────────────────────── */}
      <div style={{
        width: 220,
        minWidth: 220,
        background: '#0c1828',
        borderRight: '1px solid rgba(255,255,255,0.07)',
        display: 'flex',
        flexDirection: 'column',
        padding: '24px 0',
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.8s ease',
      }}>
        {/* Logo area */}
        <div style={{
          padding: '0 20px 24px',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          marginBottom: 20,
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          {/* Bursa emblem placeholder */}
          <div style={{
            width: 44, height: 44,
            borderRadius: '50%',
            border: '2px solid rgba(201,160,92,0.5)',
            background: 'rgba(201,160,92,0.08)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <circle cx="11" cy="11" r="8" stroke="#c9a05c" strokeWidth="1.2" opacity="0.7"/>
              <circle cx="11" cy="11" r="4" stroke="#c9a05c" strokeWidth="0.9" opacity="0.9"/>
              <circle cx="11" cy="11" r="1.8" fill="#c9a05c"/>
            </svg>
          </div>
          <div>
            <div style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 700,
              fontSize: 11,
              color: '#f0f4f8',
              lineHeight: 1.2,
              letterSpacing: '0.02em',
            }}>
              BURSA<br/>BÜYÜKŞEHİR<br/>BELEDİYESİ
            </div>
          </div>
        </div>

        {/* Sunum içeriği */}
        <div style={{
          padding: '0 20px',
          marginBottom: 12,
        }}>
          <div className="label" style={{ marginBottom: 10 }}>Sunum İçeriği</div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          {menuItems.map((item, i) => (
            <div
              key={item.n}
              onClick={i === 0 ? handleEnter : undefined}
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '8px 20px',
                cursor: i === 0 ? 'pointer' : 'default',
                borderLeft: i === 0 ? '2px solid var(--c-gold)' : '2px solid transparent',
                background: i === 0 ? 'rgba(201,160,92,0.06)' : 'transparent',
                transition: 'all 0.15s ease',
                opacity: visible ? 1 : 0,
                animation: visible ? `fadeUp 0.4s ease ${i * 0.04}s both` : 'none',
              }}
              onMouseEnter={e => {
                if (i !== 0) (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)';
              }}
              onMouseLeave={e => {
                if (i !== 0) (e.currentTarget as HTMLElement).style.background = 'transparent';
              }}
            >
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 10, color: i === 0 ? 'var(--c-gold)' : 'var(--c-text3)',
                minWidth: 20, flexShrink: 0,
              }}>
                {item.n}
              </span>
              <span style={{
                fontFamily: 'var(--font-body)',
                fontSize: 12,
                fontWeight: i === 0 ? 500 : 400,
                color: i === 0 ? 'var(--c-white)' : 'var(--c-text2)',
                lineHeight: 1.3,
              }}>
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Canlı Demo button */}
        <div style={{ padding: '16px 20px 8px', borderTop: '1px solid rgba(255,255,255,0.07)', marginTop: 8 }}>
          <div className="label" style={{ marginBottom: 8, color: 'var(--c-gold)' }}>Canlı Demo</div>
          <button
            onClick={handleEnter}
            style={{
              width: '100%', padding: '10px 14px',
              background: 'rgba(201,160,92,0.1)',
              border: '1px solid rgba(201,160,92,0.35)',
              borderRadius: 5,
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              cursor: 'pointer',
              transition: 'all 0.18s ease',
            }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'rgba(201,160,92,0.18)'}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'rgba(201,160,92,0.1)'}
          >
            <span style={{
              fontFamily: 'var(--font-body)',
              fontSize: 12, fontWeight: 600,
              color: 'var(--c-gold)',
            }}>
              Kent Zeka Platformu
            </span>
            <span style={{ color: 'var(--c-gold)', fontSize: 14 }}>→</span>
          </button>
        </div>
      </div>

      {/* ── Main content ──────────────────────────── */}
      <div style={{
        flex: 1,
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}>
        {/* Background: dark city photo effect via gradient */}
        <div style={{
          position: 'absolute', inset: 0,
          background: `
            linear-gradient(135deg,
              rgba(8,17,31,0.92) 0%,
              rgba(8,17,31,0.7) 40%,
              rgba(12,22,40,0.85) 100%
            )
          `,
          zIndex: 1,
        }} />

        {/* Abstract map lines bg */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 0,
          background: '#0b1624',
          overflow: 'hidden',
        }}>
          <svg width="100%" height="100%" style={{ opacity: 0.12 }}>
            <defs>
              <radialGradient id="rg" cx="65%" cy="45%" r="45%">
                <stop offset="0%" stopColor="#c9a05c" stopOpacity="0.4"/>
                <stop offset="100%" stopColor="#08111f" stopOpacity="0"/>
              </radialGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#rg)"/>
            {/* District boundary lines */}
            {[
              "M 60% 20% Q 70% 35% 65% 50% T 75% 70%",
              "M 50% 15% Q 58% 30% 55% 48% T 62% 65%",
              "M 70% 25% Q 75% 40% 72% 55% T 80% 72%",
              "M 40% 30% Q 55% 40% 60% 55% T 55% 75%",
            ].map((d, i) => (
              <path key={i} d={d} stroke="#c9a05c" strokeWidth="0.8" fill="none" opacity={0.4 + i * 0.1}/>
            ))}
            {/* District dots */}
            {[
              [62, 35], [70, 42], [55, 50], [74, 55], [58, 62], [78, 38],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={`${cx}%`} cy={`${cy}%`} r="3" fill="#5bbfb5" opacity="0.7"/>
            ))}
          </svg>
        </div>

        {/* Top bar */}
        <div style={{
          position: 'relative', zIndex: 2,
          padding: '20px 48px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{
            fontFamily: 'var(--font-body)', fontSize: 11,
            fontWeight: 500, letterSpacing: '0.15em',
            color: 'rgba(255,255,255,0.5)',
            textTransform: 'uppercase',
          }}>
            Bursa Kent Zeka Merkezi
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 11,
            color: 'rgba(255,255,255,0.3)',
          }}>
            00 / 08
          </div>
        </div>

        {/* Hero text */}
        <div style={{
          position: 'relative', zIndex: 2,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 48px',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.8s ease 0.2s',
        }}>
          <div style={{
            fontFamily: 'var(--font-body)', fontSize: 11,
            fontWeight: 600, letterSpacing: '0.15em',
            color: 'var(--c-gold)',
            textTransform: 'uppercase',
            marginBottom: 20,
          }}>
            Bursa Kent Zeka Merkezi
          </div>

          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(42px, 6vw, 80px)',
            fontWeight: 700,
            color: '#f0f4f8',
            lineHeight: 1.05,
            marginBottom: 8,
          }}>
            Şehrin verisi.
          </h1>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontSize: 'clamp(42px, 6vw, 80px)',
            fontWeight: 700,
            color: 'var(--c-gold)',
            lineHeight: 1.05,
            marginBottom: 36,
          }}>
            Ortak aklı.
          </h1>

          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: 15,
            fontStyle: 'italic',
            color: 'rgba(255,255,255,0.55)',
            lineHeight: 1.6,
            maxWidth: 480,
            marginBottom: 52,
          }}>
            "Bursa'yı sadece izleyen değil,<br/>
            anlayan, öngören ve yöneten bir sistem."
          </p>

          <button
            onClick={handleEnter}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 12,
              padding: '14px 28px',
              background: 'rgba(201,160,92,0.12)',
              border: '1px solid rgba(201,160,92,0.45)',
              borderRadius: 5,
              cursor: 'pointer',
              width: 'fit-content',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.background = 'rgba(201,160,92,0.22)';
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,160,92,0.7)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.background = 'rgba(201,160,92,0.12)';
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,160,92,0.45)';
            }}
          >
            <span style={{
              fontFamily: 'var(--font-body)',
              fontSize: 13, fontWeight: 600,
              color: 'var(--c-gold)',
              letterSpacing: '0.05em',
            }}>
              Demo'yu Başlat
            </span>
            <span style={{ color: 'var(--c-gold)', fontSize: 16 }}>→</span>
          </button>
        </div>

        {/* Bottom: next section hint */}
        <div style={{
          position: 'relative', zIndex: 2,
          padding: '20px 48px',
          display: 'flex', justifyContent: 'flex-end',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.8s ease 0.5s',
        }}>
          <div
            onClick={handleEnter}
            style={{
              display: 'flex', alignItems: 'center', gap: 14,
              cursor: 'pointer',
              padding: '12px 18px',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 5,
              transition: 'all 0.18s ease',
            }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.07)'}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)'}
          >
            <div style={{ textAlign: 'right' }}>
              <div className="label" style={{ color: 'var(--c-gold)', marginBottom: 2 }}>Sıradaki</div>
              <div style={{
                fontFamily: 'var(--font-body)',
                fontSize: 12, fontWeight: 500,
                color: 'var(--c-white)',
              }}>
                Akıllı Şehir Yaklaşımımız
              </div>
            </div>
            <span style={{ color: 'var(--c-text2)', fontSize: 18 }}>→</span>
          </div>
        </div>
      </div>
    </div>
  );
}