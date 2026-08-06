import { useSimStore } from '../store/simulationStore';
import { actionItems, summaryReport } from '../data/mockData';

const priorityConfig = {
  acil:    { color: '#e05252', bg: 'rgba(224,82,82,0.06)',  border: 'rgba(224,82,82,0.25)',   label: 'Acil'    },
  yüksek: { color: '#d4862a', bg: 'rgba(212,134,42,0.06)', border: 'rgba(212,134,42,0.25)',  label: 'Yüksek'  },
  orta:   { color: '#c9a05c', bg: 'rgba(201,160,92,0.05)', border: 'rgba(201,160,92,0.2)',   label: 'Orta'    },
};

function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <h2 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 20, fontWeight: 700, color: 'var(--c-white)', lineHeight: 1.2, marginBottom: 4,
      }}>
        {title}
      </h2>
      {subtitle && (
        <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: 'var(--c-text3)' }}>
          {subtitle}
        </p>
      )}
      <div className="divider-gold" style={{ marginTop: 12 }} />
    </div>
  );
}

export default function ActionPanel() {
  const { highlightedActions, showSummary, selectedAnalysis } = useSimStore();
  const isOzet = selectedAnalysis === 'ozet';

  if (isOzet || (showSummary && selectedAnalysis !== 'aksiyon')) {
    return <SummaryView />;
  }

  return (
    <div style={{ height: '100%', overflowY: 'auto' }}>
      <SectionHeader title="Önerilen Aksiyon Planı" subtitle="Yapay Zeka destekli karar önerileri" />

      {/* KZM label */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '8px 12px',
        background: 'rgba(201,160,92,0.05)',
        border: '1px solid rgba(201,160,92,0.15)',
        borderRadius: 5, marginBottom: 14,
      }}>
        <span style={{
          width: 6, height: 6, borderRadius: '50%',
          background: 'var(--c-gold)', animation: 'pulse-anim 1.8s infinite',
        }} />
        <span style={{
          fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 500,
          color: 'var(--c-gold)', letterSpacing: '0.05em',
        }}>
          Kent Zeka Merkezi — Yapay Zeka çalışıyor
        </span>
      </div>

      {/* Action items */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {actionItems.map(item => {
          const isHighlighted = highlightedActions.includes(item.id);
          const cfg = priorityConfig[item.oncelik];

          return (
            <div
              key={item.id}
              className={isHighlighted ? 'highlight-anim' : ''}
              style={{
                background: isHighlighted ? cfg.bg : 'var(--c-surface)',
                border: `1px solid ${isHighlighted ? cfg.border : 'rgba(255,255,255,0.06)'}`,
                borderRadius: 6, padding: '10px 14px',
                display: 'flex', gap: 12, alignItems: 'flex-start',
                transition: 'background 0.4s ease, border-color 0.4s ease',
              }}
            >
              <span style={{ fontSize: 18, flexShrink: 0, marginTop: 1 }}>{item.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                  <span style={{
                    fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 600,
                    color: isHighlighted ? cfg.color : 'var(--c-text2)',
                  }}>
                    {item.birim}
                  </span>
                  <span style={{
                    padding: '1px 7px', borderRadius: 20, fontSize: 8,
                    fontFamily: 'var(--font-body)', fontWeight: 600,
                    letterSpacing: '0.08em',
                    background: isHighlighted ? `${cfg.color}18` : 'rgba(255,255,255,0.04)',
                    color: isHighlighted ? cfg.color : 'var(--c-text3)',
                    border: `1px solid ${isHighlighted ? `${cfg.color}44` : 'rgba(255,255,255,0.07)'}`,
                  }}>
                    {cfg.label}
                  </span>
                  {isHighlighted && (
                    <span style={{
                      marginLeft: 'auto',
                      fontFamily: 'var(--font-body)', fontSize: 10,
                      color: 'var(--c-success)',
                      animation: 'fadeIn 0.3s ease',
                    }}>
                      ✓ Onaylandı
                    </span>
                  )}
                </div>
                <p style={{
                  fontFamily: 'var(--font-body)', fontSize: 12,
                  color: isHighlighted ? 'var(--c-text)' : 'var(--c-text2)',
                  lineHeight: 1.4,
                  transition: 'color 0.4s ease',
                }}>
                  {item.aksiyon}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary teaser */}
      {showSummary && (
        <div
          className="fade-up"
          onClick={() => useSimStore.getState().setSelectedAnalysis('ozet')}
          style={{
            marginTop: 14,
            background: 'rgba(76,175,130,0.05)',
            border: '1px solid rgba(76,175,130,0.2)',
            borderRadius: 6, padding: '12px 14px',
            cursor: 'pointer',
            transition: 'background 0.18s',
          }}
          onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'rgba(76,175,130,0.09)'}
          onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'rgba(76,175,130,0.05)'}
        >
          <div className="label" style={{ color: 'var(--c-success)', marginBottom: 5 }}>
            Özet Rapor Hazır
          </div>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 12.5, color: 'var(--c-text)', lineHeight: 1.5 }}>
            Müdahale ile <strong style={{ color: 'var(--c-gold)' }}>88 milyon TL</strong> ekonomik kayıp önlenecektir.
            Raporu görüntülemek için tıklayın →
          </p>
        </div>
      )}
    </div>
  );
}

function SummaryView() {
  const { showSummary } = useSimStore();

  const gains = [
    { label: 'Ekonomik Kazanım',    value: summaryReport.ekonomikKazanim, icon: '💰', color: 'var(--c-success)' },
    { label: 'Trafik Azalması',     value: summaryReport.trafikAzalma,    icon: '🚦', color: 'var(--c-info)'    },
    { label: 'Baskın Riski Azalma', value: summaryReport.baskinRiskAzalma, icon: '💧', color: 'var(--c-teal)'   },
    { label: 'Müdahale Hızlanma',   value: summaryReport.mudahaleSuresiAzalma, icon: '⚡', color: 'var(--c-gold)' },
  ];

  return (
    <div style={{ height: '100%', overflowY: 'auto' }}>
      <SectionHeader title="Yönetici Özet Raporu" subtitle="Simülasyon sonuçları ve kazanımlar" />

      {/* Presidential brief */}
      <div style={{
        background: 'var(--c-surface)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 6, padding: '14px 16px',
        marginBottom: 16,
      }}>
        <div className="label" style={{ marginBottom: 8, color: 'var(--c-gold)' }}>Başkana Sunum</div>
        <p style={{
          fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--c-text)', lineHeight: 1.7,
        }}>
          "Sayın Başkan, önerilen aksiyonlar uygulanırsa yaklaşık{' '}
          <strong style={{ color: 'var(--c-gold)' }}>{summaryReport.toplamKorunan}</strong> ekonomik kayıp ve{' '}
          <strong style={{ color: 'var(--c-warn)' }}>{summaryReport.etkilenenVatandas} vatandaşın</strong>{' '}
          günlük yaşamının olumsuz etkilenmesi önlenecektir."
        </p>
      </div>

      {/* Gain cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 14 }}>
        {gains.map((g, i) => (
          <div
            key={g.label}
            className="fade-up"
            style={{
              animationDelay: `${i * 0.08}s`,
              background: 'var(--c-surface)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 6, padding: '12px 14px',
            }}
          >
            <div style={{ fontSize: 18, marginBottom: 6 }}>{g.icon}</div>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: 22, fontWeight: 700,
              color: g.color, lineHeight: 1,
              marginBottom: 4,
            }}>
              {g.value}
            </div>
            <div className="label">{g.label}</div>
          </div>
        ))}
      </div>

      {showSummary ? (
        <div style={{
          background: 'rgba(76,175,130,0.05)',
          border: '1px solid rgba(76,175,130,0.2)',
          borderRadius: 5, padding: '10px 14px',
          fontFamily: 'var(--font-body)', fontSize: 11,
          color: 'var(--c-success)', textAlign: 'center',
        }}>
          ✓ Tüm birimler koordineli müdahale başlattı
        </div>
      ) : (
        <div style={{
          fontFamily: 'var(--font-body)', fontSize: 10,
          color: 'var(--c-text3)', textAlign: 'center',
          padding: '10px', border: '1px solid rgba(255,255,255,0.05)',
          borderRadius: 5,
        }}>
          Simülasyon tamamlandığında rapor güncellenir.
        </div>
      )}
    </div>
  );
}