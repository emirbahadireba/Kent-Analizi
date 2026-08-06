import { useSimStore } from '../store/simulationStore';
import { weatherNormal, weatherSim } from '../data/mockData';

const typeConfig = {
  alert: { bg: 'rgba(224,82,82,0.08)',  border: 'rgba(224,82,82,0.3)',   dot: '#e05252', label: 'Uyarı'     },
  push:  { bg: 'rgba(74,143,196,0.08)', border: 'rgba(74,143,196,0.25)', dot: '#4a8fc4', label: 'Bildirim'  },
  sms:   { bg: 'rgba(76,175,130,0.07)', border: 'rgba(76,175,130,0.22)', dot: '#4caf82', label: 'SMS'       },
  call:  { bg: 'rgba(201,160,92,0.08)', border: 'rgba(201,160,92,0.28)', dot: '#c9a05c', label: 'Arama'     },
};

export default function PhoneMockup() {
  const { visibleNotifications, isSimulating, phase } = useSimStore();
  const sim = isSimulating && phase !== 'idle';
  const weather = sim ? weatherSim : weatherNormal;

  return (
    <div style={{
      width: 210, minWidth: 210, height: '100%',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '16px 0', gap: 10,
    }}>
      <div className="label" style={{ marginBottom: 2 }}>Vatandaş Bildirimleri</div>

      {/* Phone frame */}
      <div style={{
        width: 180, height: 360,
        borderRadius: 28,
        border: '2.5px solid rgba(255,255,255,0.1)',
        background: '#0d1929',
        boxShadow: `
          0 0 0 1px rgba(0,0,0,0.5),
          0 24px 48px rgba(0,0,0,0.6),
          ${sim ? 'inset 0 0 0 1px rgba(224,82,82,0.1)' : 'inset 0 0 0 1px rgba(255,255,255,0.02)'}
        `,
        position: 'relative', overflow: 'hidden',
        transition: 'box-shadow 0.5s ease',
      }}>
        {/* Side buttons */}
        <div style={{ position: 'absolute', right: -3, top: 90, width: 3, height: 44, background: 'rgba(255,255,255,0.08)', borderRadius: '0 2px 2px 0' }} />
        <div style={{ position: 'absolute', left: -3, top: 80, width: 3, height: 30, background: 'rgba(255,255,255,0.08)', borderRadius: '2px 0 0 2px' }} />
        <div style={{ position: 'absolute', left: -3, top: 118, width: 3, height: 30, background: 'rgba(255,255,255,0.08)', borderRadius: '2px 0 0 2px' }} />

        {/* Notch */}
        <div style={{
          position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)',
          width: 72, height: 18, background: '#0a1220',
          borderRadius: '0 0 12px 12px', zIndex: 10,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
        }}>
          <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#0d1929', border: '1px solid rgba(255,255,255,0.08)' }} />
          <div style={{ width: 32, height: 4, borderRadius: 2, background: '#0d1929', border: '1px solid rgba(255,255,255,0.08)' }} />
        </div>

        {/* Screen */}
        <div style={{
          position: 'absolute', inset: 0,
          padding: '34px 9px 12px',
          display: 'flex', flexDirection: 'column', gap: 4,
          overflowY: 'hidden',
        }}>
          {/* Status bar */}
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '0 3px', marginBottom: 3,
            fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--c-text3)',
          }}>
            <span>08:3{Math.min(Math.floor(visibleNotifications.length / 2), 9)}</span>
            <span>●●●● 🔋</span>
          </div>

          {/* Weather mini */}
          <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: `1px solid ${sim ? 'rgba(224,82,82,0.2)' : 'rgba(255,255,255,0.07)'}`,
            borderRadius: 8, padding: '6px 9px',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            marginBottom: 2, transition: 'border-color 0.5s',
          }}>
            <div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: 20, fontWeight: 700,
                color: sim ? '#e8a0a0' : 'var(--c-white)',
                lineHeight: 1,
              }}>
                {weather.temp}°
              </div>
              <div style={{
                fontFamily: 'var(--font-body)',
                fontSize: 8, color: 'var(--c-text2)', marginTop: 2,
              }}>
                {weather.forecast}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{
                fontFamily: 'var(--font-body)',
                fontSize: 9, fontWeight: 700,
                color: sim ? 'var(--c-danger)' : 'var(--c-success)',
                letterSpacing: '0.05em',
                animation: sim ? 'pulse-anim 1.2s infinite' : 'none',
              }}>
                {weather.risk}
              </div>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 8, color: 'var(--c-text3)',
              }}>
                {weather.rainfall}mm · %{weather.humidity}
              </div>
            </div>
          </div>

          {/* Empty state */}
          {visibleNotifications.length === 0 && (
            <div style={{
              flex: 1, display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: 8,
            }}>
              <div style={{ fontSize: 24, opacity: 0.2 }}>🔕</div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: 9, color: 'var(--c-text3)', textAlign: 'center' }}>
                Bildirim yok
              </div>
            </div>
          )}

          {/* Notifications */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1, overflowY: 'hidden' }}>
            {visibleNotifications.slice(0, 5).map(n => {
              const cfg = typeConfig[n.type];
              return (
                <div
                  key={n.id}
                  className="slide-in-right"
                  style={{
                    background: cfg.bg,
                    border: `1px solid ${cfg.border}`,
                    borderRadius: 7,
                    padding: '6px 8px',
                    flexShrink: 0,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      <span style={{ width: 5, height: 5, borderRadius: '50%', background: cfg.dot, flexShrink: 0 }} />
                      <span style={{ fontFamily: 'var(--font-body)', fontSize: 8, fontWeight: 600, color: cfg.dot }}>
                        {n.from}
                      </span>
                    </div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--c-text3)' }}>
                      {n.time}
                    </span>
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 9, color: 'var(--c-text)',
                    lineHeight: 1.35,
                  }}>
                    {n.message}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Home indicator */}
        <div style={{
          position: 'absolute', bottom: 7, left: '50%', transform: 'translateX(-50%)',
          width: 44, height: 3, background: 'rgba(255,255,255,0.15)', borderRadius: 2,
        }} />
      </div>

      {/* Badge */}
      {visibleNotifications.length > 0 && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          fontFamily: 'var(--font-body)', fontSize: 10,
          color: 'var(--c-danger)', animation: 'pulse-anim 1.5s infinite',
        }}>
          <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--c-danger)' }} />
          {visibleNotifications.length} yeni bildirim
        </div>
      )}
    </div>
  );
}