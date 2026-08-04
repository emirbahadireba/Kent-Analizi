import Sidebar from '../components/Sidebar';
import CityMap3D from '../components/CityMap3D';
import PhoneMockup from '../components/PhoneMockup';
import AnalysisView from '../components/AnalysisView';
import ActionPanel from '../components/ActionPanel';
import RainOverlay from '../components/RainOverlay';
import { useSimStore } from '../store/simulationStore';
import { weatherNormal, weatherSim } from '../data/mockData';

function WeatherWidget() {
  const { isSimulating, phase } = useSimStore();
  const sim = isSimulating && phase !== 'idle';
  const w = sim ? weatherSim : weatherNormal;

  return (
    <div style={{
      display: 'flex', gap: 12, alignItems: 'center',
    }}>
      {/* Status indicator */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 6,
        padding: '5px 12px',
        background: sim ? 'rgba(255,59,59,0.08)' : 'rgba(0,255,136,0.06)',
        border: `1px solid ${sim ? 'rgba(255,59,59,0.4)' : 'rgba(0,255,136,0.25)'}`,
        borderRadius: 20,
        transition: 'all 0.5s ease',
      }}>
        <span style={{
          width: 7, height: 7, borderRadius: '50%',
          background: sim ? '#ff3b3b' : '#00ff88',
          boxShadow: sim ? '0 0 8px #ff3b3b' : '0 0 6px #00ff88',
          animation: sim ? 'pulse-anim 0.8s infinite' : 'none',
        }} />
        <span style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 9, fontWeight: 700,
          color: sim ? '#ff3b3b' : '#00ff88',
          letterSpacing: '0.1em',
        }}>
          {w.risk}
        </span>
      </div>

      {[
        { label: '🌡️', value: `${w.temp}°C` },
        { label: '💧', value: `${w.rainfall}mm` },
        { label: '💨', value: `${w.wind}km/h` },
        { label: '☁️', value: `${w.humidity}%` },
      ].map(item => (
        <div key={item.label} style={{
          display: 'flex', alignItems: 'center', gap: 4,
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 11,
        }}>
          <span>{item.label}</span>
          <span style={{ color: sim && item.label === '💧' ? '#ff8888' : '#c8d8f0', transition: 'color 0.5s' }}>
            {item.value}
          </span>
        </div>
      ))}

      <div style={{
        fontFamily: "'Exo 2', sans-serif",
        fontSize: 11, color: sim ? '#ff8888' : '#6b8aad',
        transition: 'color 0.5s ease',
      }}>
        {w.forecast}
      </div>
    </div>
  );
}

function SimButton() {
  const { isSimulating, startSimulation, resetSimulation, phase } = useSimStore();

  if (!isSimulating) {
    return (
      <button
        onClick={startSimulation}
        style={{
          padding: '8px 20px',
          background: 'transparent',
          border: '1px solid rgba(255,170,0,0.6)',
          borderRadius: 4,
          color: '#ffaa00',
          fontFamily: "'Orbitron', monospace",
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: '0.2em',
          cursor: 'pointer',
          boxShadow: '0 0 12px rgba(255,170,0,0.15)',
          transition: 'all 0.2s ease',
          textTransform: 'uppercase',
          display: 'flex', alignItems: 'center', gap: 6,
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLElement).style.background = 'rgba(255,170,0,0.1)';
          (e.currentTarget as HTMLElement).style.boxShadow = '0 0 24px rgba(255,170,0,0.3)';
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLElement).style.background = 'transparent';
          (e.currentTarget as HTMLElement).style.boxShadow = '0 0 12px rgba(255,170,0,0.15)';
        }}
      >
        <span style={{ fontSize: 14 }}>▶</span>
        CANLANDIR
      </button>
    );
  }

  return (
    <button
      onClick={resetSimulation}
      style={{
        padding: '8px 20px',
        background: 'rgba(255,59,59,0.08)',
        border: '1px solid rgba(255,59,59,0.5)',
        borderRadius: 4,
        color: '#ff3b3b',
        fontFamily: "'Orbitron', monospace",
        fontSize: 10,
        fontWeight: 700,
        letterSpacing: '0.2em',
        cursor: 'pointer',
        boxShadow: '0 0 12px rgba(255,59,59,0.2)',
        animation: phase !== 'complete' ? 'pulse-anim 1.5s infinite' : 'none',
        display: 'flex', alignItems: 'center', gap: 6,
      }}
    >
      <span style={{ fontSize: 12 }}>■</span>
      {phase === 'complete' ? 'SIFIRLA' : 'SİMÜLASYON AKTİF'}
    </button>
  );
}

export default function DashboardPage() {
  const { selectedAnalysis } = useSimStore();
  const isAction = selectedAnalysis === 'aksiyon' || selectedAnalysis === 'ozet';

  return (
    <div style={{
      width: '100vw', height: '100vh',
      background: '#030712',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }}>
      <RainOverlay />

      {/* Top header bar */}
      <div style={{
        height: 48,
        borderBottom: '1px solid #1e3a5f',
        background: 'linear-gradient(90deg, #080d1a, #060b18)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 16px',
        gap: 16,
        flexShrink: 0,
        position: 'relative',
        zIndex: 10,
      }}>
        {/* Logo / title */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          borderRight: '1px solid #1e3a5f',
          paddingRight: 16,
          flexShrink: 0,
        }}>
          <div style={{
            width: 28, height: 28, borderRadius: '50%',
            border: '1.5px solid rgba(0,212,255,0.5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(0,212,255,0.05)',
          }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="7" cy="7" r="5" stroke="#00d4ff" strokeWidth="1" opacity="0.7"/>
              <circle cx="7" cy="7" r="2" stroke="#00d4ff" strokeWidth="0.8"/>
              <line x1="7" y1="2" x2="7" y2="12" stroke="#00d4ff" strokeWidth="0.6" opacity="0.5"/>
              <line x1="2" y1="7" x2="12" y2="7" stroke="#00d4ff" strokeWidth="0.6" opacity="0.5"/>
            </svg>
          </div>
          <div>
            <div style={{
              fontFamily: "'Orbitron', monospace",
              fontSize: 9, fontWeight: 700,
              color: '#00d4ff', letterSpacing: '0.15em',
            }}>
              KENT ZEKA MERKEZİ
            </div>
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 7, color: '#3d5a7a',
            }}>
              BURSA · SENARYO 1
            </div>
          </div>
        </div>

        {/* Weather */}
        <WeatherWidget />

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Simulate button */}
        <SimButton />

        {/* Clock */}
        <div style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 11, color: '#3d5a7a',
          borderLeft: '1px solid #1e3a5f',
          paddingLeft: 14,
          flexShrink: 0,
        }}>
          08:30 · 2026-08-04
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* Sidebar */}
        <Sidebar />

        {/* Center + Right */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {/* 3D Map + Analysis split */}
          <div style={{ flex: 1, display: 'flex', overflow: 'hidden', minHeight: 0 }}>
            {/* 3D Map */}
            <div style={{
              flex: isAction ? '0 0 50%' : '0 0 50%',
              borderRight: '1px solid #1e3a5f',
              position: 'relative',
              overflow: 'hidden',
            }}>
              <CityMap3D />
            </div>

            {/* Analysis / Action panel */}
            <div style={{
              flex: 1,
              padding: '14px 16px',
              overflowY: 'auto',
              background: 'linear-gradient(180deg, #060b18 0%, #030712 100%)',
            }}>
              {isAction ? <ActionPanel /> : <AnalysisView />}
            </div>
          </div>
        </div>

        {/* Right: Phone mockup */}
        <div style={{
          borderLeft: '1px solid #1e3a5f',
          background: 'linear-gradient(180deg, #060b18, #030712)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <PhoneMockup />
        </div>
      </div>

      {/* Bottom status bar */}
      <div style={{
        height: 24,
        borderTop: '1px solid #1e3a5f',
        background: '#050912',
        display: 'flex',
        alignItems: 'center',
        padding: '0 14px',
        gap: 20,
        flexShrink: 0,
      }}>
        {[
          { label: 'VERİ KAYNAĞI', value: '47 aktif' },
          { label: 'IoT SENSÖR', value: '1.284 çevrimiçi' },
          { label: 'YZ ANALİZİ', value: '8/8 tamamlandı' },
          { label: 'GİZLİLİK', value: 'HİZMETE ÖZEL' },
        ].map(item => (
          <div key={item.label} style={{
            display: 'flex', gap: 6,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 8,
          }}>
            <span style={{ color: '#3d5a7a' }}>{item.label}:</span>
            <span style={{ color: '#6b8aad' }}>{item.value}</span>
          </div>
        ))}
        <div style={{ flex: 1 }} />
        <span style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 8, color: '#3d5a7a',
        }}>
          BURSA BÜYÜKŞEHİR BELEDİYESİ © 2026 — DEMO
        </span>
      </div>
    </div>
  );
}