import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const TITLE = "BURSA KENT ZEKA MERKEZİ";
const SUBTITLE = "Akıllı Şehir Karar Destek Sistemi";

export default function IntroPage() {
  const navigate = useNavigate();
  const [visibleCount, setVisibleCount] = useState(0);
  const [showSubtitle, setShowSubtitle] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [showLayers, setShowLayers] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      i++;
      setVisibleCount(i);
      if (i >= TITLE.length) clearInterval(t);
    }, 55);

    const t2 = setTimeout(() => setShowSubtitle(true), TITLE.length * 55 + 200);
    const t3 = setTimeout(() => setShowLayers(true), TITLE.length * 55 + 600);
    const t4 = setTimeout(() => setShowButton(true), TITLE.length * 55 + 1000);

    return () => { clearInterval(t); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, []);

  function handleEnter() {
    setExiting(true);
    setTimeout(() => navigate('/dashboard'), 700);
  }

  const layers = [
    { n: 1, name: "Veri Toplama",          ready: true  },
    { n: 2, name: "Veri Entegrasyon",      ready: true  },
    { n: 3, name: "Büyük Veri Platformu",  ready: false },
    { n: 4, name: "Yapay Zeka & Analitik", ready: false },
    { n: 5, name: "Sunum Katmanı",         ready: false },
  ];

  return (
    <div
      style={{
        width: '100vw', height: '100vh',
        background: '#030712',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        overflow: 'hidden', position: 'relative',
        transition: 'opacity 0.7s ease',
        opacity: exiting ? 0 : 1,
      }}
    >
      {/* Grid background */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `
          linear-gradient(rgba(0,212,255,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,212,255,0.04) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)',
      }} />

      {/* Radial glow center */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 600, height: 600,
        borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(0,132,255,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Bursa silhouette SVG */}
      <div style={{
        position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)',
        opacity: 0.06,
        pointerEvents: 'none',
      }}>
        <svg width="1200" height="220" viewBox="0 0 1200 220" fill="none">
          <path d="M0,220 L0,160 C50,155 80,140 120,148 C160,156 180,130 220,125
            C260,120 280,135 320,128 C360,121 380,100 420,95 C460,90 490,105 530,98
            C570,91 590,70 640,65 C690,60 710,80 760,88 C810,96 840,75 880,78
            C920,81 940,95 980,100 C1020,105 1050,90 1100,95 C1130,98 1160,110 1200,115
            L1200,220 Z" fill="#00d4ff" />
          <path d="M0,220 L0,175 C40,170 70,158 110,162 C150,166 175,145 215,140
            C255,135 275,150 315,143 C355,136 375,115 415,110 C455,105 485,120 525,113
            C565,106 585,85 635,80 C685,75 705,95 755,103 C805,111 835,90 875,93
            C915,96 935,110 975,115 C1015,120 1045,105 1095,110 C1125,113 1160,125 1200,130
            L1200,220 Z" fill="#0084ff" opacity="0.5" />
          {/* Uludağ peak */}
          <path d="M580,30 L620,90 L640,65 L660,90 L700,30 Z" fill="#00d4ff" opacity="0.4" />
          {/* Buildings */}
          {[80,140,200,270,350,430,510,590,670,750,830,910,990,1060,1120].map((x,i)=>(
            <rect key={i} x={x} y={170 - (i%4)*12 - 5} width={8 + (i%3)*4} height={20 + (i%4)*12} fill="#00d4ff" opacity="0.3" />
          ))}
        </svg>
      </div>

      {/* Floating particles */}
      {Array.from({length: 20}).map((_, i) => (
        <div key={i} style={{
          position: 'absolute',
          left: `${5 + (i * 4.7) % 90}%`,
          top: `${10 + (i * 6.3) % 80}%`,
          width: i % 3 === 0 ? 3 : 2,
          height: i % 3 === 0 ? 3 : 2,
          borderRadius: '50%',
          background: i % 2 === 0 ? '#00d4ff' : '#0084ff',
          opacity: 0.3 + (i % 5) * 0.1,
          animation: `pulse-anim ${1.5 + (i % 4) * 0.5}s ease-in-out infinite`,
          animationDelay: `${(i * 0.3) % 2}s`,
        }} />
      ))}

      {/* Bursa logo / emblem hint */}
      <div style={{ marginBottom: 24, position: 'relative' }}>
        <div style={{
          width: 72, height: 72, borderRadius: '50%',
          border: '2px solid rgba(0,212,255,0.4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'rgba(0,212,255,0.05)',
          boxShadow: '0 0 20px rgba(0,212,255,0.2)',
          animation: 'pulse-anim 2s ease-in-out infinite',
        }}>
          <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
            <circle cx="19" cy="19" r="14" stroke="#00d4ff" strokeWidth="1.5" opacity="0.6"/>
            <circle cx="19" cy="19" r="7" stroke="#00d4ff" strokeWidth="1" opacity="0.8"/>
            <line x1="19" y1="5" x2="19" y2="33" stroke="#00d4ff" strokeWidth="1" opacity="0.5"/>
            <line x1="5" y1="19" x2="33" y2="19" stroke="#00d4ff" strokeWidth="1" opacity="0.5"/>
            <circle cx="19" cy="19" r="2.5" fill="#00d4ff"/>
          </svg>
        </div>
      </div>

      {/* Main title */}
      <h1 style={{
        fontFamily: "'Orbitron', monospace",
        fontSize: 'clamp(22px, 3.5vw, 48px)',
        fontWeight: 800,
        letterSpacing: '0.12em',
        color: '#fff',
        textShadow: '0 0 20px rgba(0,212,255,0.6), 0 0 60px rgba(0,132,255,0.3)',
        marginBottom: 16,
        textAlign: 'center',
        lineHeight: 1.2,
      }}>
        {TITLE.slice(0, visibleCount).split('').map((ch, i) => (
          <span key={i} style={{
            display: 'inline-block',
            animation: 'letterAppear 0.3s ease forwards',
            color: ch === ' ' ? 'transparent' : undefined,
          }}>
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        ))}
        <span style={{ opacity: visibleCount < TITLE.length ? 1 : 0, color: '#00d4ff', animation: 'blink 0.7s infinite' }}>|</span>
      </h1>

      {/* Subtitle */}
      <p style={{
        fontFamily: "'Exo 2', sans-serif",
        fontSize: 'clamp(13px, 1.4vw, 18px)',
        color: '#6b8aad',
        letterSpacing: '0.3em',
        textTransform: 'uppercase',
        marginBottom: 40,
        opacity: showSubtitle ? 1 : 0,
        transform: showSubtitle ? 'translateY(0)' : 'translateY(10px)',
        transition: 'opacity 0.6s ease, transform 0.6s ease',
      }}>
        {SUBTITLE}
      </p>

      {/* Layer status badges */}
      <div style={{
        display: 'flex', gap: 8, marginBottom: 48,
        opacity: showLayers ? 1 : 0,
        transform: showLayers ? 'translateY(0)' : 'translateY(10px)',
        transition: 'opacity 0.6s ease, transform 0.6s ease',
        flexWrap: 'wrap', justifyContent: 'center',
      }}>
        {layers.map(l => (
          <div key={l.n} style={{
            padding: '5px 14px',
            borderRadius: 20,
            border: `1px solid ${l.ready ? 'rgba(0,255,136,0.4)' : 'rgba(30,58,95,0.8)'}`,
            background: l.ready ? 'rgba(0,255,136,0.06)' : 'rgba(10,15,30,0.8)',
            fontSize: 11,
            fontFamily: "'JetBrains Mono', monospace",
            color: l.ready ? '#00ff88' : '#3d5a7a',
            display: 'flex', alignItems: 'center', gap: 6,
          }}>
            <span style={{
              width: 6, height: 6, borderRadius: '50%',
              background: l.ready ? '#00ff88' : '#3d5a7a',
              boxShadow: l.ready ? '0 0 6px #00ff88' : 'none',
            }} />
            Katman {l.n}: {l.name}
          </div>
        ))}
      </div>

      {/* Enter button */}
      <button
        onClick={handleEnter}
        style={{
          opacity: showButton ? 1 : 0,
          transform: showButton ? 'translateY(0) scale(1)' : 'translateY(16px) scale(0.95)',
          transition: 'opacity 0.6s ease, transform 0.6s ease, background 0.2s, box-shadow 0.2s',
          padding: '16px 48px',
          background: 'transparent',
          border: '1px solid rgba(0,212,255,0.6)',
          borderRadius: 4,
          color: '#00d4ff',
          fontFamily: "'Orbitron', monospace",
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: '0.2em',
          cursor: 'pointer',
          textTransform: 'uppercase',
          boxShadow: '0 0 20px rgba(0,212,255,0.15), inset 0 0 20px rgba(0,212,255,0.05)',
          position: 'relative',
          overflow: 'hidden',
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLButtonElement).style.background = 'rgba(0,212,255,0.1)';
          (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 40px rgba(0,212,255,0.35), inset 0 0 30px rgba(0,212,255,0.1)';
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
          (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 20px rgba(0,212,255,0.15), inset 0 0 20px rgba(0,212,255,0.05)';
        }}
      >
        Uygulamaya Giriş Yap
      </button>

      {/* Corner decorations */}
      <div className="corner-tl" style={{ position: 'fixed', top: 24, left: 24, width: 20, height: 20, borderColor: 'rgba(0,212,255,0.3)' }} />
      <div className="corner-tr" style={{ position: 'fixed', top: 24, right: 24, width: 20, height: 20, borderColor: 'rgba(0,212,255,0.3)' }} />
      <div className="corner-bl" style={{ position: 'fixed', bottom: 24, left: 24, width: 20, height: 20, borderColor: 'rgba(0,212,255,0.3)' }} />
      <div className="corner-br" style={{ position: 'fixed', bottom: 24, right: 24, width: 20, height: 20, borderColor: 'rgba(0,212,255,0.3)' }} />

      {/* Bottom bar */}
      <div style={{
        position: 'fixed', bottom: 20, left: '50%', transform: 'translateX(-50%)',
        display: 'flex', gap: 24, alignItems: 'center',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 11, color: '#3d5a7a', letterSpacing: '0.1em',
        opacity: showButton ? 1 : 0, transition: 'opacity 0.6s ease',
      }}>
        <span>SİSTEM v2.4.1</span>
        <span style={{ color: 'rgba(0,212,255,0.2)' }}>|</span>
        <span>BURSA BELEDİYESİ</span>
        <span style={{ color: 'rgba(0,212,255,0.2)' }}>|</span>
        <span>GİZLİLİK: HİZMETE ÖZEL</span>
      </div>
    </div>
  );
}