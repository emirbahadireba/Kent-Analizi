import { useSimStore } from '../store/simulationStore';
import { analyses } from '../data/mockData';

const MENU_ITEMS = [
  { id: 'mimari',   label: 'Katman Mimarisi',       icon: '🏗️',  group: 'sistem' },
  { id: 'senaryo',  label: 'Senaryo 1 — 08:30',     icon: '⏰',  group: 'sistem' },
  ...analyses.map(a => ({ id: a.id, label: a.title, icon: a.icon, group: 'analiz' })),
  { id: 'aksiyon',  label: 'Aksiyon Planı',          icon: '⚡',  group: 'aksiyon' },
  { id: 'ozet',     label: 'Özet Rapor',             icon: '📊',  group: 'aksiyon' },
];

export default function Sidebar() {
  const { selectedAnalysis, setSelectedAnalysis, isSimulating, phase } = useSimStore();

  const grouped = {
    sistem: MENU_ITEMS.filter(m => m.group === 'sistem'),
    analiz: MENU_ITEMS.filter(m => m.group === 'analiz'),
    aksiyon: MENU_ITEMS.filter(m => m.group === 'aksiyon'),
  };

  function renderGroup(title: string, items: typeof MENU_ITEMS) {
    return (
      <div style={{ marginBottom: 8 }}>
        <div style={{
          padding: '6px 16px',
          fontSize: 9,
          fontFamily: "'JetBrains Mono', monospace",
          color: '#3d5a7a',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          borderBottom: '1px solid rgba(30,58,95,0.4)',
          marginBottom: 2,
        }}>
          {title}
        </div>
        {items.map(item => {
          const isActive = selectedAnalysis === item.id;
          const isAnaliz = item.group === 'analiz';
          const analiz = isAnaliz ? analyses.find(a => a.id === item.id) : null;
          const hasAlert = isSimulating && analiz && (phase !== 'idle' && phase !== 'rain');

          return (
            <button
              key={item.id}
              onClick={() => setSelectedAnalysis(item.id)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '9px 14px',
                background: isActive
                  ? 'linear-gradient(90deg, rgba(0,212,255,0.12), transparent)'
                  : 'transparent',
                border: 'none',
                borderLeft: `2px solid ${isActive ? '#00d4ff' : 'transparent'}`,
                borderRadius: '0 4px 4px 0',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.18s ease',
                marginBottom: 1,
              }}
              onMouseEnter={e => {
                if (!isActive) {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(0,212,255,0.05)';
                }
              }}
              onMouseLeave={e => {
                if (!isActive) {
                  (e.currentTarget as HTMLElement).style.background = 'transparent';
                }
              }}
            >
              <span style={{ fontSize: 14, minWidth: 20, textAlign: 'center' }}>{item.icon}</span>
              <span style={{
                flex: 1,
                fontSize: 11.5,
                fontFamily: "'Exo 2', sans-serif",
                fontWeight: isActive ? 600 : 400,
                color: isActive ? '#00d4ff' : '#6b8aad',
                lineHeight: 1.3,
              }}>
                {item.label}
              </span>
              {hasAlert && (
                <span style={{
                  width: 7, height: 7,
                  borderRadius: '50%',
                  background: analiz?.alertLevel === 'critical' ? '#ff3b3b' : '#ffaa00',
                  boxShadow: `0 0 6px ${analiz?.alertLevel === 'critical' ? '#ff3b3b' : '#ffaa00'}`,
                  animation: 'pulse-anim 1s infinite',
                  flexShrink: 0,
                }} />
              )}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div style={{
      width: 220,
      minWidth: 220,
      height: '100%',
      background: 'linear-gradient(180deg, #0a0f1e 0%, #060b18 100%)',
      borderRight: '1px solid #1e3a5f',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{
        padding: '14px 16px',
        borderBottom: '1px solid #1e3a5f',
        background: 'rgba(0,212,255,0.03)',
      }}>
        <div style={{
          fontFamily: "'Orbitron', monospace",
          fontSize: 9,
          fontWeight: 700,
          color: '#00d4ff',
          letterSpacing: '0.2em',
          marginBottom: 4,
        }}>
          KENT ZEKA MERKEZİ
        </div>
        <div style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 9,
          color: '#3d5a7a',
        }}>
          SENARYO 1 · 08:30 SABAH
        </div>
      </div>

      {/* Menu */}
      <div style={{ flex: 1, overflowY: 'auto', paddingTop: 8, paddingBottom: 8 }}>
        {renderGroup('Sistem', grouped.sistem)}
        {renderGroup('Analizler', grouped.analiz)}
        {renderGroup('Karar', grouped.aksiyon)}
      </div>

      {/* Status footer */}
      <div style={{
        padding: '10px 14px',
        borderTop: '1px solid #1e3a5f',
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{
            width: 7, height: 7, borderRadius: '50%',
            background: isSimulating ? '#ff3b3b' : '#00ff88',
            boxShadow: isSimulating ? '0 0 8px #ff3b3b' : '0 0 6px #00ff88',
            animation: isSimulating ? 'pulse-anim 0.8s infinite' : 'none',
          }} />
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 9,
            color: isSimulating ? '#ff3b3b' : '#00ff88',
            letterSpacing: '0.1em',
          }}>
            {isSimulating ? 'SİMÜLASYON AKTİF' : 'NORMAL OPERASYON'}
          </span>
        </div>
        <div style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 9, color: '#3d5a7a',
        }}>
          BURSA / 2026-08-04 08:30
        </div>
      </div>
    </div>
  );
}