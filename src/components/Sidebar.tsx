import { useSimStore } from '../store/simulationStore';
import { analyses } from '../data/mockData';

const MENU_ITEMS = [
  { id: 'mimari',   label: 'Katman Mimarisi',       n: '01', group: 'sistem' },
  { id: 'senaryo',  label: 'Senaryo 1 — 08:30',     n: '02', group: 'sistem' },
  ...analyses.map((a, i) => ({ id: a.id, label: a.title, n: `0${i + 3}`, group: 'analiz' })),
  { id: 'aksiyon',  label: 'Aksiyon Planı',          n: '11', group: 'karar' },
  { id: 'ozet',     label: 'Özet Rapor',             n: '12', group: 'karar' },
];

export default function Sidebar() {
  const { selectedAnalysis, setSelectedAnalysis, isSimulating, phase } = useSimStore();

  const grouped = {
    sistem: MENU_ITEMS.filter(m => m.group === 'sistem'),
    analiz: MENU_ITEMS.filter(m => m.group === 'analiz'),
    karar:  MENU_ITEMS.filter(m => m.group === 'karar'),
  };

  function renderGroup(title: string, items: typeof MENU_ITEMS) {
    return (
      <div style={{ marginBottom: 4 }}>
        <div style={{
          padding: '10px 20px 6px',
          fontFamily: 'var(--font-body)',
          fontSize: 9, fontWeight: 700,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'var(--c-text3)',
        }}>
          {title}
        </div>
        {items.map(item => {
          const isActive = selectedAnalysis === item.id;
          const analiz = analyses.find(a => a.id === item.id);
          const hasAlert = isSimulating && analiz && phase !== 'idle' && phase !== 'rain';

          return (
            <button
              key={item.id}
              onClick={() => setSelectedAnalysis(item.id)}
              style={{
                width: '100%',
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '8px 20px',
                background: isActive ? 'rgba(201,160,92,0.07)' : 'transparent',
                border: 'none',
                borderLeft: `2px solid ${isActive ? 'var(--c-gold)' : 'transparent'}`,
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.15s ease',
              }}
              onMouseEnter={e => {
                if (!isActive) (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)';
              }}
              onMouseLeave={e => {
                if (!isActive) (e.currentTarget as HTMLElement).style.background = 'transparent';
              }}
            >
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 9,
                color: isActive ? 'var(--c-gold)' : 'var(--c-text3)',
                minWidth: 18, flexShrink: 0,
              }}>
                {item.n}
              </span>
              <span style={{
                flex: 1,
                fontFamily: 'var(--font-body)',
                fontSize: 12,
                fontWeight: isActive ? 500 : 400,
                color: isActive ? 'var(--c-white)' : 'var(--c-text2)',
                lineHeight: 1.3,
              }}>
                {item.label}
              </span>
              {hasAlert && (
                <span style={{
                  width: 6, height: 6, borderRadius: '50%',
                  background: analiz?.alertLevel === 'critical' ? 'var(--c-danger)' : 'var(--c-warn)',
                  flexShrink: 0,
                  animation: 'pulse-anim 1.2s infinite',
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
      width: 220, minWidth: 220, height: '100%',
      background: '#0c1828',
      borderRight: '1px solid rgba(255,255,255,0.07)',
      display: 'flex', flexDirection: 'column',
      overflow: 'hidden',
    }}>
      {/* Logo */}
      <div style={{
        padding: '16px 20px',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        display: 'flex', alignItems: 'center', gap: 12,
        flexShrink: 0,
      }}>
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          border: '1.5px solid rgba(201,160,92,0.45)',
          background: 'rgba(201,160,92,0.06)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle cx="9" cy="9" r="6.5" stroke="#c9a05c" strokeWidth="1" opacity="0.7"/>
            <circle cx="9" cy="9" r="3" stroke="#c9a05c" strokeWidth="0.8"/>
            <circle cx="9" cy="9" r="1.4" fill="#c9a05c"/>
          </svg>
        </div>
        <div>
          <div style={{
            fontFamily: 'var(--font-body)',
            fontSize: 9, fontWeight: 700,
            color: 'var(--c-white)',
            letterSpacing: '0.06em',
            lineHeight: 1.4,
          }}>
            BURSA BÜYÜKŞEHİR<br/>BELEDİYESİ
          </div>
        </div>
      </div>

      {/* Menu */}
      <div style={{ flex: 1, overflowY: 'auto', paddingTop: 8, paddingBottom: 8 }}>
        {renderGroup('Sistem', grouped.sistem)}
        {renderGroup('Analizler', grouped.analiz)}
        {renderGroup('Karar', grouped.karar)}
      </div>

      {/* Status footer */}
      <div style={{
        padding: '12px 20px',
        borderTop: '1px solid rgba(255,255,255,0.07)',
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 4 }}>
          <span style={{
            width: 6, height: 6, borderRadius: '50%',
            background: isSimulating ? 'var(--c-danger)' : 'var(--c-success)',
            animation: isSimulating ? 'pulse-anim 0.9s infinite' : 'none',
          }} />
          <span style={{
            fontFamily: 'var(--font-body)',
            fontSize: 10, fontWeight: 500,
            color: isSimulating ? 'var(--c-danger)' : 'var(--c-success)',
            letterSpacing: '0.08em',
          }}>
            {isSimulating ? 'Simülasyon Aktif' : 'Normal Operasyon'}
          </span>
        </div>
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 9, color: 'var(--c-text3)',
        }}>
          08:30 · 2026-08-04
        </div>
      </div>
    </div>
  );
}