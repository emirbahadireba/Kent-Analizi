import { useSimStore } from '../store/simulationStore';
import { actionItems, summaryReport } from '../data/mockData';

const priorityConfig = {
  acil:    { color: '#ff3b3b', bg: 'rgba(255,59,59,0.08)',  border: 'rgba(255,59,59,0.4)',  label: 'ACİL'    },
  yüksek: { color: '#ffaa00', bg: 'rgba(255,170,0,0.06)', border: 'rgba(255,170,0,0.3)',  label: 'YÜKSEK'  },
  orta:   { color: '#00d4ff', bg: 'rgba(0,212,255,0.04)', border: 'rgba(0,212,255,0.25)', label: 'ORTA'    },
};

export default function ActionPanel() {
  const { highlightedActions, showSummary, selectedAnalysis } = useSimStore();

  const isAksiyon = selectedAnalysis === 'aksiyon';
  const isOzet = selectedAnalysis === 'ozet';

  if (isOzet || (showSummary && !isAksiyon)) {
    return <SummaryView />;
  }

  if (!isAksiyon) return null;

  return (
    <div style={{ height: '100%', overflowY: 'auto', paddingBottom: 12 }}>
      {/* Header */}
      <div style={{ marginBottom: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <span style={{ fontSize: 18 }}>⚡</span>
          <span style={{
            fontFamily: "'Orbitron', monospace",
            fontSize: 11, fontWeight: 700,
            color: '#00d4ff', letterSpacing: '0.1em',
          }}>
            YAPAY ZEKA ÖNERİLEN AKSİYON PLANI
          </span>
        </div>
        <div style={{ height: 1, background: 'linear-gradient(90deg, rgba(0,212,255,0.3), transparent)', marginTop: 8 }} />
      </div>

      {/* KZM label */}
      <div style={{
        background: 'rgba(0,132,255,0.06)',
        border: '1px solid rgba(0,132,255,0.2)',
        borderRadius: 6, padding: '8px 12px',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 9, color: '#6b8aad',
        marginBottom: 12,
        display: 'flex', alignItems: 'center', gap: 6,
      }}>
        <span style={{
          width: 6, height: 6, borderRadius: '50%',
          background: '#00d4ff', boxShadow: '0 0 6px #00d4ff',
          animation: 'pulse-anim 1.5s infinite',
        }} />
        KENT ZEKA MERKEZİ — YAPAY ZEKA ÇALIŞIYOR
      </div>

      {/* Action items */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {actionItems.map(item => {
          const isHighlighted = highlightedActions.includes(item.id);
          const cfg = priorityConfig[item.oncelik];

          return (
            <div
              key={item.id}
              className={isHighlighted ? 'highlight-anim' : ''}
              style={{
                background: isHighlighted ? cfg.bg : 'rgba(10,15,30,0.6)',
                border: `1px solid ${isHighlighted ? cfg.border : 'rgba(30,58,95,0.4)'}`,
                borderRadius: 8,
                padding: '10px 12px',
                display: 'flex',
                gap: 10,
                alignItems: 'flex-start',
                transition: 'background 0.4s ease, border-color 0.4s ease',
              }}
            >
              <span style={{ fontSize: 18, flexShrink: 0, marginTop: 1 }}>{item.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                  <span style={{
                    fontFamily: "'Orbitron', monospace",
                    fontSize: 9, fontWeight: 700,
                    color: isHighlighted ? cfg.color : '#3d5a7a',
                    letterSpacing: '0.1em',
                  }}>
                    {item.birim}
                  </span>
                  <span style={{
                    padding: '1px 6px',
                    borderRadius: 10,
                    fontSize: 8,
                    fontFamily: "'JetBrains Mono', monospace",
                    background: isHighlighted ? `${cfg.color}22` : 'rgba(30,58,95,0.3)',
                    color: isHighlighted ? cfg.color : '#3d5a7a',
                    border: `1px solid ${isHighlighted ? `${cfg.color}66` : '#1e3a5f'}`,
                  }}>
                    {cfg.label}
                  </span>
                  {isHighlighted && (
                    <span style={{
                      marginLeft: 'auto',
                      fontSize: 9, color: '#00ff88',
                      fontFamily: "'JetBrains Mono', monospace",
                      animation: 'fadeUp 0.3s ease',
                    }}>
                      ✓ Onaylandı
                    </span>
                  )}
                </div>
                <div style={{
                  fontFamily: "'Exo 2', sans-serif",
                  fontSize: 11.5,
                  color: isHighlighted ? '#c8d8f0' : '#6b8aad',
                  lineHeight: 1.4,
                  transition: 'color 0.4s ease',
                }}>
                  {item.aksiyon}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mini summary teaser */}
      {showSummary && (
        <div
          className="fade-up"
          style={{
            marginTop: 16,
            background: 'rgba(0,255,136,0.06)',
            border: '1px solid rgba(0,255,136,0.3)',
            borderRadius: 8, padding: '12px 14px',
            cursor: 'pointer',
          }}
          onClick={() => useSimStore.getState().setSelectedAnalysis('ozet')}
        >
          <div style={{
            fontFamily: "'Orbitron', monospace",
            fontSize: 10, color: '#00ff88',
            letterSpacing: '0.1em', marginBottom: 4,
          }}>
            📊 ÖZET RAPOR HAZIR
          </div>
          <div style={{
            fontFamily: "'Exo 2', sans-serif",
            fontSize: 11, color: '#88ffcc',
          }}>
            Müdahale ile <strong>88 milyon TL</strong> ekonomik kayıp önlenecektir.
            Raporu görüntülemek için tıklayın →
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryView() {
  const { showSummary } = useSimStore();

  const gains = [
    { label: 'Ekonomik Kazanım',    value: summaryReport.ekonomikKazanim, icon: '💰', color: '#00ff88' },
    { label: 'Trafik Azalması',     value: summaryReport.trafikAzalma,    icon: '🚦', color: '#00d4ff' },
    { label: 'Baskın Riski Azalma', value: summaryReport.baskinRiskAzalma, icon: '💧', color: '#0084ff' },
    { label: 'Müdahale Hızlanma',   value: summaryReport.mudahaleSuresiAzalma, icon: '⚡', color: '#ffaa00' },
  ];

  return (
    <div style={{ height: '100%', overflowY: 'auto', paddingBottom: 12 }}>
      {/* Header */}
      <div style={{ marginBottom: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <span style={{ fontSize: 18 }}>📊</span>
          <span style={{
            fontFamily: "'Orbitron', monospace",
            fontSize: 11, fontWeight: 700,
            color: '#00d4ff', letterSpacing: '0.1em',
          }}>
            YÖNETİCİ ÖZET RAPORU
          </span>
        </div>
        <div style={{ height: 1, background: 'linear-gradient(90deg, rgba(0,212,255,0.3), transparent)', marginTop: 8 }} />
      </div>

      {/* Presidential brief */}
      <div style={{
        background: 'rgba(0,212,255,0.05)',
        border: '1px solid rgba(0,212,255,0.25)',
        borderRadius: 8, padding: '12px 14px',
        marginBottom: 14,
        fontFamily: "'Exo 2', sans-serif",
        fontSize: 12, color: '#c8d8f0',
        lineHeight: 1.7,
      }}>
        <span style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 9, color: '#00d4ff',
          display: 'block', marginBottom: 6, letterSpacing: '0.1em',
        }}>
          BAŞKANA SUNUM
        </span>
        "Sayın Başkan, önerilen aksiyonlar uygulanırsa yaklaşık{' '}
        <strong style={{ color: '#00ff88' }}>{summaryReport.toplamKorunan}</strong> ekonomik kayıp ve{' '}
        <strong style={{ color: '#ffaa00' }}>{summaryReport.etkilenenVatandas} vatandaşın</strong> günlük yaşamının
        olumsuz etkilenmesi önlenecektir."
      </div>

      {/* Gain cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 14 }}>
        {gains.map((g, i) => (
          <div
            key={g.label}
            className="fade-up"
            style={{
              animationDelay: `${i * 0.1}s`,
              background: 'rgba(10,15,30,0.8)',
              border: `1px solid ${g.color}44`,
              borderRadius: 8, padding: '10px 12px',
            }}
          >
            <div style={{ fontSize: 20, marginBottom: 4 }}>{g.icon}</div>
            <div style={{
              fontFamily: "'Orbitron', monospace",
              fontSize: 16, fontWeight: 700,
              color: g.color,
              textShadow: `0 0 10px ${g.color}88`,
              marginBottom: 2,
            }}>
              {g.value}
            </div>
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 8, color: '#6b8aad',
              letterSpacing: '0.05em',
            }}>
              {g.label}
            </div>
          </div>
        ))}
      </div>

      {!showSummary && (
        <div style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 9, color: '#3d5a7a',
          textAlign: 'center', padding: '12px',
          border: '1px solid rgba(30,58,95,0.3)',
          borderRadius: 6,
        }}>
          Simülasyon tamamlandığında rapor güncellenir.
        </div>
      )}

      {showSummary && (
        <div
          className="fade-up"
          style={{
            background: 'rgba(0,255,136,0.04)',
            border: '1px solid rgba(0,255,136,0.2)',
            borderRadius: 6, padding: '8px 12px',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 9, color: '#00ff88',
            textAlign: 'center',
          }}
        >
          ✓ Tüm birimler koordineli müdahale başlattı
        </div>
      )}
    </div>
  );
}