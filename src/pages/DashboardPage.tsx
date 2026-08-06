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
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      {/* Risk badge */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 7,
        padding: '4px 12px',
        background: sim ? 'rgba(224,82,82,0.1)' : 'rgba(76,175,130,0.08)',
        border: `1px solid ${sim ? 'rgba(224,82,82,0.3)' : 'rgba(76,175,130,0.25)'}`,
        borderRadius: 20,
        transition: 'all 0.5s ease',
      }}>
        <span style={{
          width: 6, height: 6, borderRadius: '50%',
          background: sim ? 'var(--c-danger)' : 'var(--c-success)',
          animation: sim ? 'pulse-anim 0.9s infinite' : 'none',
        }} />
        <span style={{
          fontFamily: 'var(--font-body)',
          fontSize: 10, fontWeight: 600,
          color: sim ? 'var(--c-danger)' : 'var(--c-success)',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
        }}>
          {w.risk}
        </span>
      </div>

      {/* Weather stats */}
      {[
        { icon: '🌡️', val: `${w.temp}°C` },
        { icon: '🌧️', val: `${w.rainfall}mm` },
        { icon: '💨', val: `${w.wind}km/h` },
        { icon: '💧', val: `${w.humidity}%` },
      ].map(item => (
        <div key={item.icon} style={{
          display: 'flex', alignItems: 'center', gap: 5,
          fontFamily: 'var(--font-body)',
          fontSize: 12,
        }}>
          <span style={{ fontSize: 12 }}>{item.icon}</span>
          <span style={{
            color: sim && item.icon === '🌧️' ? 'var(--c-danger)' : 'var(--c-text)',
            fontWeight: 500,
            transition: 'color 0.5s',
          }}>
            {item.val}
          </span>
        </div>
      ))}

      <span style={{
        fontFamily: 'var(--font-body)',
        fontSize: 11, color: 'var(--c-text2)',
        transition: 'color 0.5s',
      }}>
        {w.forecast}
      </span>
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
          background: 'rgba(201,160,92,0.1)',
          border: '1px solid rgba(201,160,92,0.4)',
          borderRadius: 4,
          color: 'var(--c-gold)',
          fontFamily: 'var(--font-body)',
          fontSize: 11, fontWeight: 600,
          letterSpacing: '0.08em',
          cursor: 'pointer',
          transition: 'all 0.18s ease',
          display: 'flex', alignItems: 'center', gap: 7,
          textTransform: 'uppercase',
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLElement).style.background = 'rgba(201,160,92,0.18)';
          (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,160,92,0.65)';
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLElement).style.background = 'rgba(201,160,92,0.1)';
          (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,160,92,0.4)';
        }}
      >
        <span style={{ fontSize: 10 }}>▶</span>
        Canlandır
      </button>
    );
  }

  return (
    <button
      onClick={resetSimulation}
      style={{
        padding: '8px 20px',
        background: 'rgba(224,82,82,0.1)',
        border: '1px solid rgba(224,82,82,0.4)',
        borderRadius: 4,
        color: 'var(--c-danger)',
        fontFamily: 'var(--font-body)',
        fontSize: 11, fontWeight: 600,
        letterSpacing: '0.08em',
        cursor: 'pointer',
        display: 'flex', alignItems: 'center', gap: 7,
        animation: phase !== 'complete' ? 'pulse-anim 2s infinite' : 'none',
        textTransform: 'uppercase',
      }}
    >
      <span style={{ fontSize: 10 }}>■</span>
      {phase === 'complete' ? 'Sıfırla' : 'Simülasyon Aktif'}
    </button>
  );
}

export default function DashboardPage() {
  const { selectedAnalysis } = useSimStore();
  const isAction = selectedAnalysis === 'aksiyon' || selectedAnalysis === 'ozet';

  return (
    <div style={{
      width: '100vw', height: '100vh',
      background: 'var(--c-bg)',
      display: 'flex', flexDirection: 'column',
      overflow: 'hidden',
    }}>
      <RainOverlay />

      {/* ── Top header ─────────────────────────── */}
      <div style={{
        height: 50,
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        background: '#0c1828',
        display: 'flex', alignItems: 'center',
        padding: '0 20px',
        gap: 20, flexShrink: 0,
        position: 'relative', zIndex: 10,
      }}>
        {/* Brand */}
        <div style={{
          fontFamily: 'var(--font-body)',
          fontSize: 10, fontWeight: 600,
          letterSpacing: '0.14em', textTransform: 'uppercase',
          color: 'var(--c-text2)',
          borderRight: '1px solid rgba(255,255,255,0.08)',
          paddingRight: 20, flexShrink: 0,
        }}>
          Kent Zeka Merkezi
        </div>

        <WeatherWidget />

        <div style={{ flex: 1 }} />

        <SimButton />

        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 10, color: 'var(--c-text3)',
          borderLeft: '1px solid rgba(255,255,255,0.07)',
          paddingLeft: 16, flexShrink: 0,
        }}>
          08:30 · 2026-08-04
        </div>
      </div>

      {/* ── Body ───────────────────────────────── */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        <Sidebar />

        <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
          {/* 3D Map */}
          <div style={{
            flex: '0 0 50%',
            borderRight: '1px solid rgba(255,255,255,0.07)',
            position: 'relative', overflow: 'hidden',
          }}>
            <CityMap3D />
          </div>

          {/* Analysis panel */}
          <div style={{
            flex: 1,
            padding: '20px',
            overflowY: 'auto',
            background: 'var(--c-bg)',
          }}>
            {isAction ? <ActionPanel /> : <AnalysisView />}
          </div>
        </div>

        {/* Phone */}
        <div style={{
          borderLeft: '1px solid rgba(255,255,255,0.07)',
          background: '#0c1828',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <PhoneMockup />
        </div>
      </div>

      {/* ── Bottom status bar ──────────────────── */}
      <div style={{
        height: 26,
        borderTop: '1px solid rgba(255,255,255,0.07)',
        background: '#0c1828',
        display: 'flex', alignItems: 'center',
        padding: '0 20px', gap: 24,
        flexShrink: 0,
      }}>
        {[
          { k: 'Veri Kaynağı', v: '47 aktif' },
          { k: 'IoT Sensör', v: '1.284 çevrimiçi' },
          { k: 'YZ Analizi', v: '8/8 tamamlandı' },
          { k: 'Gizlilik', v: 'Hizmete Özel' },
        ].map(item => (
          <div key={item.k} style={{
            display: 'flex', gap: 6,
            fontFamily: 'var(--font-body)', fontSize: 10,
          }}>
            <span style={{ color: 'var(--c-text3)' }}>{item.k}:</span>
            <span style={{ color: 'var(--c-text2)' }}>{item.v}</span>
          </div>
        ))}
        <div style={{ flex: 1 }} />
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 10, color: 'var(--c-text3)' }}>
          Bursa Büyükşehir Belediyesi © 2026 — Demo
        </span>
      </div>
    </div>
  );
}