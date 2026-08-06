import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from 'recharts';
import { useSimStore } from '../store/simulationStore';
import {
  analyses, rainfallHistory, trafficData, pumpStatus,
  transitLines, healthAccessData, responseTimeData, layers
} from '../data/mockData';

const TOOLTIP_STYLE = {
  background: '#0e1c30',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: 5,
  fontSize: 11,
  fontFamily: 'var(--font-body)',
  color: '#d4dde8',
};

function MetricCard({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div style={{
      background: highlight ? 'rgba(224,82,82,0.06)' : 'var(--c-surface)',
      border: `1px solid ${highlight ? 'rgba(224,82,82,0.25)' : 'rgba(255,255,255,0.07)'}`,
      borderRadius: 6, padding: '10px 14px',
      minWidth: 120, flex: 1,
      transition: 'all 0.4s ease',
    }}>
      <div style={{
        fontFamily: 'var(--font-body)', fontSize: 9, fontWeight: 600,
        letterSpacing: '0.1em', textTransform: 'uppercase',
        color: 'var(--c-text3)', marginBottom: 6,
      }}>
        {label}
      </div>
      <div style={{
        fontFamily: 'var(--font-display)',
        fontSize: 20, fontWeight: 700,
        color: highlight ? 'var(--c-danger)' : 'var(--c-white)',
        lineHeight: 1,
      }}>
        {value}
      </div>
    </div>
  );
}

function AlertBanner({ text, level }: { text: string; level: string }) {
  const colors: Record<string, { bg: string; border: string; dot: string; text: string }> = {
    critical: { bg: 'rgba(224,82,82,0.08)',  border: 'rgba(224,82,82,0.3)',   dot: '#e05252', text: '#e8a0a0' },
    high:     { bg: 'rgba(212,134,42,0.07)', border: 'rgba(212,134,42,0.3)',  dot: '#d4862a', text: '#e8c47a' },
    medium:   { bg: 'rgba(74,143,196,0.07)', border: 'rgba(74,143,196,0.25)', dot: '#4a8fc4', text: '#96bedd' },
    low:      { bg: 'rgba(76,175,130,0.06)', border: 'rgba(76,175,130,0.2)',  dot: '#4caf82', text: '#8cd4b4' },
  };
  const c = colors[level] ?? colors.low;

  return (
    <div style={{
      background: c.bg, border: `1px solid ${c.border}`,
      borderRadius: 6, padding: '10px 14px',
      display: 'flex', alignItems: 'flex-start', gap: 10,
    }}>
      <span style={{
        width: 7, height: 7, borderRadius: '50%',
        background: c.dot, marginTop: 4, flexShrink: 0,
        animation: level === 'critical' ? 'pulse-anim 1s infinite' : 'none',
      }} />
      <span style={{
        fontFamily: 'var(--font-body)', fontSize: 12.5, color: c.text, lineHeight: 1.5,
      }}>
        {text}
      </span>
    </div>
  );
}

function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <h2 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 20, fontWeight: 700, color: 'var(--c-white)',
        marginBottom: subtitle ? 4 : 0, lineHeight: 1.2,
      }}>
        {title}
      </h2>
      {subtitle && (
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 11, color: 'var(--c-text3)',
        }}>
          {subtitle}
        </p>
      )}
      <div className="divider-gold" style={{ marginTop: 12 }} />
    </div>
  );
}

// ─── Charts ──────────────────────────────────────────────────────────────────
function AltyapiView({ sim }: { sim: boolean }) {
  const data = rainfallHistory.map(d => ({ ...d, value: sim ? d.simValue : d.value }));
  return (
    <>
      <div className="label" style={{ marginBottom: 8 }}>Son 15 Yıl Yağış Verisi (mm)</div>
      <ResponsiveContainer width="100%" height={150}>
        <LineChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: -20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="year" tick={{ fill: '#4a5e74', fontSize: 8, fontFamily: 'IBM Plex Mono' }} />
          <YAxis tick={{ fill: '#4a5e74', fontSize: 8, fontFamily: 'IBM Plex Mono' }} />
          <Tooltip contentStyle={TOOLTIP_STYLE} />
          <Line type="monotone" dataKey="value" stroke={sim ? '#e05252' : '#c9a05c'} strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </>
  );
}

function TrafikView({ sim }: { sim: boolean }) {
  const data = trafficData.map(d => ({ time: d.time, yoğunluk: sim ? d.sim : d.normal }));
  return (
    <>
      <div className="label" style={{ marginBottom: 8 }}>Trafik Yoğunluğu (%)</div>
      <ResponsiveContainer width="100%" height={150}>
        <BarChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: -20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="time" tick={{ fill: '#4a5e74', fontSize: 8, fontFamily: 'IBM Plex Mono' }} />
          <YAxis tick={{ fill: '#4a5e74', fontSize: 8, fontFamily: 'IBM Plex Mono' }} />
          <Tooltip contentStyle={TOOLTIP_STYLE} />
          <Bar dataKey="yoğunluk" fill={sim ? '#e05252' : '#4a8fc4'} radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </>
  );
}

function PompaView({ sim }: { sim: boolean }) {
  const data = pumpStatus.map(p => ({
    name: p.name.split(' – ')[1] ?? p.name,
    Kapasite: sim ? p.sim : p.normal,
  }));
  return (
    <>
      <div className="label" style={{ marginBottom: 8 }}>Pompa Sağlık Göstergesi (%)</div>
      <ResponsiveContainer width="100%" height={150}>
        <BarChart data={data} layout="vertical" margin={{ top: 4, right: 20, bottom: 0, left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis type="number" domain={[0, 100]} tick={{ fill: '#4a5e74', fontSize: 8 }} />
          <YAxis type="category" dataKey="name" tick={{ fill: '#8a9bb0', fontSize: 9 }} width={55} />
          <Tooltip contentStyle={TOOLTIP_STYLE} />
          <Bar dataKey="Kapasite" fill={sim ? '#d4862a' : '#4caf82'} radius={[0, 3, 3, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </>
  );
}

function SaglikView({ sim }: { sim: boolean }) {
  const data = healthAccessData.map(h => ({
    name: h.hastane.split(' ')[0],
    Süre: sim ? h.sim : h.normal,
  }));
  return (
    <>
      <div className="label" style={{ marginBottom: 8 }}>Hastane Erişim Süreleri (dk)</div>
      <ResponsiveContainer width="100%" height={150}>
        <BarChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: -20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="name" tick={{ fill: '#4a5e74', fontSize: 8 }} />
          <YAxis tick={{ fill: '#4a5e74', fontSize: 8 }} />
          <Tooltip contentStyle={TOOLTIP_STYLE} />
          <Bar dataKey="Süre" fill={sim ? '#e05252' : '#4a8fc4'} radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </>
  );
}

function AsayisView({ sim }: { sim: boolean }) {
  const data = responseTimeData.map(r => ({
    bölge: r.bölge, Normal: r.normal, Simülasyon: r.sim,
  }));
  return (
    <>
      <div className="label" style={{ marginBottom: 8 }}>Bölgesel Müdahale Süresi (dk)</div>
      <ResponsiveContainer width="100%" height={150}>
        <BarChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: -20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="bölge" tick={{ fill: '#4a5e74', fontSize: 8 }} />
          <YAxis tick={{ fill: '#4a5e74', fontSize: 8 }} />
          <Tooltip contentStyle={TOOLTIP_STYLE} />
          <Legend wrapperStyle={{ fontSize: 9, color: '#8a9bb0' }} />
          <Bar dataKey="Normal" fill="#4a8fc4" radius={[3, 3, 0, 0]} />
          {sim && <Bar dataKey="Simülasyon" fill="#e05252" radius={[3, 3, 0, 0]} />}
        </BarChart>
      </ResponsiveContainer>
    </>
  );
}

function TopluTasimaView({ sim }: { sim: boolean }) {
  const data = transitLines.map(t => ({ hat: t.hat, Yolcu: t.yolcu }));
  return (
    <>
      <div className="label" style={{ marginBottom: 8 }}>Hat Yolcu Doluluk (kişi)</div>
      <ResponsiveContainer width="100%" height={150}>
        <BarChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: -20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="hat" tick={{ fill: '#4a5e74', fontSize: 9 }} />
          <YAxis tick={{ fill: '#4a5e74', fontSize: 8 }} />
          <Tooltip contentStyle={TOOLTIP_STYLE} />
          <Bar dataKey="Yolcu" fill={sim ? '#d4862a' : '#4a8fc4'} radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </>
  );
}

// ─── Katman Mimarisi ─────────────────────────────────────────────────────────
function MimariView() {
  const sources: Record<number, string[]> = {
    1: ['CBS', 'ERP', 'E-Belediye', 'BUSKİ', 'AFAD', 'Meteoroloji', 'Trafik Sensörleri', 'IoT Kameralar'],
    2: ['API Gateway', 'Event Bus', 'Kafka', 'RabbitMQ', 'ETL', 'MDM', 'ESB'],
    3: ['Postgres', 'Object Storage', 'Elasticsearch', 'Data Lake', 'Data Warehouse', 'Graph DB'],
    4: ['YZ Motoru', 'Makine Öğrenmesi', 'Tahminleme', 'Anomali Tespiti', 'Optimizasyon'],
    5: ['9 Fonksiyonel Alan Masası', 'GIS Görselleştirme', 'Dashboard', 'Mobil Uygulama'],
  };
  const icons: Record<number, string> = { 1: '📡', 2: '🔗', 3: '🗄️', 4: '🤖', 5: '🖥️' };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {layers.map(l => (
        <div key={l.id} style={{
          background: 'var(--c-surface)',
          border: `1px solid ${l.ready ? 'rgba(76,175,130,0.2)' : 'rgba(255,255,255,0.06)'}`,
          borderRadius: 6, padding: '10px 14px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <span style={{ fontSize: 15 }}>{icons[l.id]}</span>
            <span style={{
              fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 500,
              color: l.ready ? 'var(--c-white)' : 'var(--c-text2)',
              flex: 1,
            }}>
              Katman {l.id}: {l.name}
            </span>
            <span style={{
              padding: '2px 9px', borderRadius: 20,
              fontSize: 9, fontFamily: 'var(--font-body)', fontWeight: 600,
              background: l.ready ? 'rgba(76,175,130,0.1)' : 'rgba(255,255,255,0.04)',
              color: l.ready ? 'var(--c-success)' : 'var(--c-text3)',
              border: `1px solid ${l.ready ? 'rgba(76,175,130,0.25)' : 'rgba(255,255,255,0.07)'}`,
              letterSpacing: '0.08em',
            }}>
              {l.ready ? 'Hazır' : 'Hazırlanmadı'}
            </span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {sources[l.id]?.map(s => (
              <span key={s} style={{
                padding: '2px 8px',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 3, fontSize: 9,
                fontFamily: 'var(--font-mono)',
                color: 'var(--c-text2)',
              }}>
                {s}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Senaryo ─────────────────────────────────────────────────────────────────
function SenaryoView() {
  const { isSimulating } = useSimStore();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{
        background: 'var(--c-surface)',
        border: '1px solid rgba(201,160,92,0.2)',
        borderRadius: 6, padding: '14px 16px',
      }}>
        <div className="label" style={{ color: 'var(--c-gold)', marginBottom: 6 }}>
          Senaryo 1 — Sabah Koordinasyon Toplantısı
        </div>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: 12.5, color: 'var(--c-text2)', lineHeight: 1.6 }}>
          Saat: 08:30 · Belediye Başkanı, Vali, Genel Sekreter ve ilgili birim yöneticileri
        </p>
      </div>

      <div style={{
        background: 'var(--c-surface)',
        border: '1px solid rgba(212,134,42,0.25)',
        borderRadius: 6, padding: '14px 16px',
        display: 'flex', gap: 12, alignItems: 'flex-start',
      }}>
        <span style={{ fontSize: 20, flexShrink: 0 }}>🤖</span>
        <div>
          <div className="label" style={{ color: 'var(--c-warn)', marginBottom: 6 }}>Yapay Zeka Uyarısı</div>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--c-text)', lineHeight: 1.6 }}>
            "Önümüzdeki 6 saat içerisinde şehir genelinde{' '}
            <strong style={{ color: 'var(--c-gold)' }}>55 mm yağış</strong> beklenmektedir."
          </p>
        </div>
      </div>

      <div className="label" style={{ marginTop: 4 }}>8 Veri Katmanı Analiz Ediliyor</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
        {analyses.map(a => (
          <div key={a.id} style={{
            background: 'var(--c-surface)',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: 5, padding: '8px 12px',
            display: 'flex', gap: 8, alignItems: 'center',
          }}>
            <span style={{ fontSize: 14 }}>{a.icon}</span>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 10.5, color: 'var(--c-text2)' }}>
              {a.title}
            </span>
          </div>
        ))}
      </div>

      {!isSimulating && (
        <div style={{
          marginTop: 4, padding: '10px 14px',
          background: 'rgba(201,160,92,0.04)',
          border: '1px solid rgba(201,160,92,0.15)',
          borderRadius: 5,
          fontFamily: 'var(--font-body)',
          fontSize: 11, color: 'var(--c-text3)', textAlign: 'center',
        }}>
          ▶ Simülasyonu başlatmak için "Canlandır" butonuna basın
        </div>
      )}
    </div>
  );
}

// ─── Main router ─────────────────────────────────────────────────────────────
export default function AnalysisView() {
  const { selectedAnalysis, isSimulating, phase } = useSimStore();
  const sim = isSimulating && phase !== 'idle' && phase !== 'rain';
  const analiz = analyses.find(a => a.id === selectedAnalysis);

  function renderChart() {
    if (selectedAnalysis === 'altyapi') return <AltyapiView sim={sim} />;
    if (selectedAnalysis === 'trafik') return <TrafikView sim={sim} />;
    if (selectedAnalysis === 'altyapi-risk') return <PompaView sim={sim} />;
    if (selectedAnalysis === 'saglik') return <SaglikView sim={sim} />;
    if (selectedAnalysis === 'asayis') return <AsayisView sim={sim} />;
    if (selectedAnalysis === 'toplu-tasima') return <TopluTasimaView sim={sim} />;
    return null;
  }

  if (selectedAnalysis === 'mimari') return (
    <div style={{ height: '100%', overflowY: 'auto' }}>
      <SectionHeader title="Akıllı Şehir Referans Mimarisi" subtitle="5 katmanlı veri ve karar altyapısı" />
      <MimariView />
    </div>
  );

  if (selectedAnalysis === 'senaryo') return (
    <div style={{ height: '100%', overflowY: 'auto' }}>
      <SectionHeader title="Senaryo 1" subtitle="Sabah Koordinasyon Toplantısı — 08:30" />
      <SenaryoView />
    </div>
  );

  if (!analiz) return null;

  return (
    <div style={{ height: '100%', overflowY: 'auto' }}>
      <SectionHeader title={analiz.title} subtitle={analiz.subtitle} />

      <div style={{ marginBottom: 12 }}>
        <AlertBanner
          text={sim ? analiz.alertSim : analiz.alertNormal}
          level={sim ? analiz.alertLevel : 'low'}
        />
      </div>

      {/* Metrics */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        {analiz.metrics.map(m => (
          <MetricCard
            key={m.label}
            label={m.label}
            value={sim ? m.sim : m.normal}
            highlight={sim && m.sim !== m.normal}
          />
        ))}
      </div>

      {/* Chart */}
      {renderChart() && (
        <div style={{
          background: 'var(--c-surface)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: 6, padding: '14px',
          marginBottom: 14,
        }}>
          {renderChart()}
        </div>
      )}

      {/* Sources */}
      <div>
        <div className="label" style={{ marginBottom: 6 }}>Veri Kaynakları</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
          {analiz.sources.map(s => (
            <span key={s} style={{
              padding: '2px 9px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 3, fontSize: 9,
              fontFamily: 'var(--font-mono)',
              color: 'var(--c-text3)',
            }}>
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}