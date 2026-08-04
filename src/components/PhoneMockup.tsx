import { useSimStore } from '../store/simulationStore';
import { weatherNormal, weatherSim } from '../data/mockData';

const typeConfig = {
  alert: { bg: 'rgba(255,59,59,0.12)', border: '#ff3b3b', dot: '#ff3b3b', label: '⚠️ UYARI' },
  push:  { bg: 'rgba(0,212,255,0.08)', border: '#00d4ff', dot: '#00d4ff', label: '🔔 BİLDİRİM' },
  sms:   { bg: 'rgba(0,255,136,0.07)', border: '#00ff88', dot: '#00ff88', label: '💬 SMS' },
  call:  { bg: 'rgba(255,170,0,0.08)', border: '#ffaa00', dot: '#ffaa00', label: '📞 ARAMA' },
};

export default function PhoneMockup() {
  const { visibleNotifications, isSimulating, phase } = useSimStore();
  const weather = isSimulating && phase !== 'idle' ? weatherSim : weatherNormal;

  return (
    <div style={{
      width: 220,
      minWidth: 220,
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '12px 0',
      gap: 8,
    }}>
      {/* Label */}
      <div style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 9,
        color: '#3d5a7a',
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        marginBottom: 4,
      }}>
        Vatandaş Bildirimleri
      </div>

      {/* Phone frame */}
      <div style={{
        width: 196,
        height: 380,
        borderRadius: 32,
        border: '3px solid #1e3a5f',
        background: 'linear-gradient(180deg, #080d1a 0%, #050912 100%)',
        boxShadow: `
          0 0 0 1px #0a1628,
          0 20px 60px rgba(0,0,0,0.8),
          inset 0 0 20px rgba(0,212,255,0.03),
          ${isSimulating && phase !== 'idle' ? '0 0 30px rgba(255,59,59,0.2)' : '0 0 15px rgba(0,212,255,0.08)'}
        `,
        position: 'relative',
        overflow: 'hidden',
        transition: 'box-shadow 0.5s ease',
      }}>
        {/* Side buttons */}
        <div style={{
          position: 'absolute', right: -5, top: 100,
          width: 4, height: 50, background: '#1e3a5f', borderRadius: '0 2px 2px 0',
        }} />
        <div style={{
          position: 'absolute', left: -5, top: 90,
          width: 4, height: 35, background: '#1e3a5f', borderRadius: '2px 0 0 2px',
        }} />
        <div style={{
          position: 'absolute', left: -5, top: 135,
          width: 4, height: 35, background: '#1e3a5f', borderRadius: '2px 0 0 2px',
        }} />

        {/* Notch */}
        <div style={{
          position: 'absolute', top: 10, left: '50%', transform: 'translateX(-50%)',
          width: 80, height: 20, background: '#050912',
          borderRadius: '0 0 14px 14px', zIndex: 10,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
        }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#0a1628', border: '1px solid #1e3a5f' }} />
          <div style={{ width: 36, height: 5, borderRadius: 3, background: '#0a1628', border: '1px solid #1e3a5f' }} />
        </div>

        {/* Screen content */}
        <div style={{
          position: 'absolute', inset: 0,
          padding: '38px 10px 10px',
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
          overflowY: 'hidden',
        }}>
          {/* Status bar */}
          <div style={{
            display: 'flex', justifyContent: 'space-between',
            fontSize: 9, color: '#3d5a7a',
            fontFamily: "'JetBrains Mono', monospace",
            marginBottom: 4, padding: '0 4px',
          }}>
            <span>08:3{Math.floor(visibleNotifications.length / 2)}</span>
            <span style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
              <span>●●●●</span>
              <span>WiFi</span>
              <span>🔋</span>
            </span>
          </div>

          {/* Weather mini widget */}
          <div style={{
            background: 'rgba(10,15,30,0.8)',
            border: `1px solid ${isSimulating && phase !== 'idle' ? 'rgba(255,59,59,0.3)' : 'rgba(30,58,95,0.5)'}`,
            borderRadius: 10,
            padding: '7px 10px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 4,
            transition: 'border-color 0.5s ease',
          }}>
            <div>
              <div style={{ fontSize: 18, fontWeight: 700, color: isSimulating && phase !== 'idle' ? '#ff8888' : '#c8d8f0', fontFamily: "'Exo 2', sans-serif" }}>
                {weather.temp}°
              </div>
              <div style={{ fontSize: 8, color: '#6b8aad', fontFamily: "'JetBrains Mono', monospace" }}>
                {weather.forecast}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{
                fontSize: 9, fontFamily: "'JetBrains Mono', monospace",
                color: weather.risk === 'KRİTİK' ? '#ff3b3b' : '#00ff88',
                fontWeight: 700,
                animation: weather.risk === 'KRİTİK' ? 'pulse-anim 0.8s infinite' : 'none',
              }}>
                {weather.risk}
              </div>
              <div style={{ fontSize: 8, color: '#3d5a7a', fontFamily: "'JetBrains Mono', monospace" }}>
                {weather.rainfall}mm · {weather.humidity}% nem
              </div>
            </div>
          </div>

          {/* Empty state */}
          {visibleNotifications.length === 0 && (
            <div style={{
              flex: 1, display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: 8,
            }}>
              <div style={{ fontSize: 28, opacity: 0.3 }}>🔕</div>
              <div style={{
                fontSize: 9, color: '#3d5a7a',
                fontFamily: "'JetBrains Mono', monospace",
                textAlign: 'center',
              }}>
                Bildirim yok
              </div>
            </div>
          )}

          {/* Notifications */}
          <div style={{
            display: 'flex', flexDirection: 'column', gap: 4,
            overflowY: 'hidden', flex: 1,
          }}>
            {visibleNotifications.slice(0, 5).map((n) => {
              const cfg = typeConfig[n.type];
              return (
                <div
                  key={n.id}
                  className="slide-in-right"
                  style={{
                    background: cfg.bg,
                    border: `1px solid ${cfg.border}`,
                    borderRadius: 8,
                    padding: '6px 8px',
                    flexShrink: 0,
                  }}
                >
                  <div style={{
                    display: 'flex', justifyContent: 'space-between',
                    alignItems: 'center', marginBottom: 3,
                  }}>
                    <span style={{
                      fontSize: 8, fontFamily: "'JetBrains Mono', monospace",
                      color: cfg.dot, fontWeight: 700,
                    }}>
                      {cfg.label}
                    </span>
                    <span style={{ fontSize: 8, color: '#3d5a7a', fontFamily: "'JetBrains Mono', monospace" }}>
                      {n.time}
                    </span>
                  </div>
                  <div style={{
                    fontSize: 9, fontFamily: "'Exo 2', sans-serif",
                    color: '#c8d8f0', fontWeight: 500, lineHeight: 1.3,
                  }}>
                    <span style={{ color: cfg.dot, fontSize: 8, display: 'block', marginBottom: 1 }}>
                      {n.from}
                    </span>
                    {n.message}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Home indicator */}
        <div style={{
          position: 'absolute', bottom: 8, left: '50%', transform: 'translateX(-50%)',
          width: 50, height: 4, background: '#1e3a5f', borderRadius: 2,
        }} />

        {/* Alert flash overlay */}
        {isSimulating && phase === 'notify1' && (
          <div style={{
            position: 'absolute', inset: 0, borderRadius: 30,
            background: 'rgba(255,59,59,0.08)',
            animation: 'pulse-anim 0.5s ease',
            pointerEvents: 'none',
          }} />
        )}
      </div>

      {/* Notification count badge */}
      {visibleNotifications.length > 0 && (
        <div style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 9, color: '#ff3b3b',
          display: 'flex', alignItems: 'center', gap: 4,
          animation: 'pulse-anim 1s infinite',
        }}>
          <span style={{
            width: 6, height: 6, borderRadius: '50%',
            background: '#ff3b3b', boxShadow: '0 0 6px #ff3b3b',
          }} />
          {visibleNotifications.length} yeni bildirim
        </div>
      )}
    </div>
  );
}