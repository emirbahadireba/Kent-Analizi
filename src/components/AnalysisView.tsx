import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from 'recharts';
import { useSimStore } from '../store/simulationStore';
import {
  analyses, rainfallHistory, trafficData, pumpStatus,
  transitLines, healthAccessData, responseTimeData, layers
} from '../data/mockData';

function MetricCard({ label, value, unit, highlight }: { label: string; value: string; unit?: string; highlight?: boolean }) {
  return (
    <div style={{
      background: highlight ? 'rgba(255,59,59,0.08)' : 'rgba(0,212,255,0.04)',
      border: `1px solid ${highlight ? 'rgba(255,59,59,0.4)' : 'rgba(30,58,95,0.6)'}`,
      borderRadius: 6,
      padding: '8px 12px',
      minWidth: 110,
      transition: 'all 0.4s ease',
    }}>
      <div style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 9,
        color: '#6b8aad',
        marginBottom: 3,
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
      }}>
        {label}
      </div>
      <div style={{
        fontFamily: "'Orbitron', monospace",
        fontSize: 18,
        fontWeight: 700,
        color: highlight ? '#ff8888' : '#00d4ff',
        lineHeight: 1,
      }}>
        {value}
        {unit && <span style={{ fontSize: 10, marginLeft: 3, color: '#6b8aad' }}>{unit}</span>}
      </div>
    </div>
  );
}

function AlertBanner({ text, level }: { text: string; level: string }) {
  const colors = {
    critical: { bg: 'rgba(255,59,59,0.1)', border: '#ff3b3b', text: '#ff8888', dot: '#ff3b3b' },
    high:     { bg: 'rgba(255,170,0,0.08)', border: '#ffaa00', text: '#ffcc44', dot: '#ffaa00' },
    medium:   { bg: 'rgba(0,212,255,0.06)', border: '#00d4ff', text: '#88ddff', dot: '#00d4ff' },
    low:      { bg: 'rgba(0,255,136,0.06)', border: '#00ff88', text: '#88ffcc', dot: '#00ff88' },
  };
  const c = colors[level as keyof typeof colors] || colors.low;

  return (
    <div style={{
      background: c.bg, border: `1px solid ${c.border}`,
      borderRadius: 6, padding: '10px 14px',
      display: 'flex', alignItems: 'flex-start', gap: 10,
    }}>
      <span style={{
        width: 8, height: 8, borderRadius: '50%',
        background: c.dot, boxShadow: `0 0 8px ${c.dot}`,
        marginTop: 4, flexShrink: 0,
        animation: level === 'critical' ? 'pulse-anim 0.8s infinite' : 'none',
      }} />
      <span style={{
        fontFamily: "'Exo 2', sans-serif",
        fontSize: 12, color: c.text, lineHeight: 1.4,
      }}>
        {text}
      </span>
    </div>
  );
}

// ─── Individual analysis views ────────────────────────────────────────────────
function AltyapiView({ sim }: { sim: boolean }) {
  const data = rainfallHistory.map(d => ({ ...d, value: sim ? d.simValue : d.value }));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: '#3d5a7a', marginBottom: 4 }}>
        SON 15 YIL YAĞIŞ VERİSİ (mm)
      </div>
      <ResponsiveContainer width="100%" height={160}>
        <LineChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: -20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#0d2040" />
          <XAxis dataKey="year" tick={{ fill: '#3d5a7a', fontSize: 8, fontFamily: 'JetBrains Mono' }} />
          <YAxis tick={{ fill: '#3d5a7a', fontSize: 8, fontFamily: 'JetBrains Mono' }} />
          <Tooltip contentStyle={{ background: '#0a0f1e', border: '1px solid #1e3a5f', borderRadius: 6, fontSize: 11 }} />
          <Line type="monotone" dataKey="value" stroke={sim ? '#ff3b3b' : '#00d4ff'} strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function TrafikView({ sim }: { sim: boolean }) {
  const data = trafficData.map(d => ({ time: d.time, yoğunluk: sim ? d.sim : d.normal }));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: '#3d5a7a' }}>
        TRAFIK YOĞUNLUK GRAFİĞİ (%)
      </div>
      <ResponsiveContainer width="100%" height={150}>
        <BarChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: -20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#0d2040" />
          <XAxis dataKey="time" tick={{ fill: '#3d5a7a', fontSize: 8, fontFamily: 'JetBrains Mono' }} />
          <YAxis tick={{ fill: '#3d5a7a', fontSize: 8, fontFamily: 'JetBrains Mono' }} />
          <Tooltip contentStyle={{ background: '#0a0f1e', border: '1px solid #1e3a5f', borderRadius: 6, fontSize: 11 }} />
          <Bar dataKey="yoğunluk" fill={sim ? '#ff3b3b' : '#0084ff'} radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function PompaView({ sim }: { sim: boolean }) {
  const data = pumpStatus.map(p => ({
    name: p.name.replace('Pompa ', 'P').split(' – ')[0],
    Kapasite: sim ? p.sim : p.normal,
  }));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: '#3d5a7a' }}>
        POMPA SAĞLIK GÖSTERGESİ (%)
      </div>
      <ResponsiveContainer width="100%" height={150}>
        <BarChart data={data} layout="vertical" margin={{ top: 4, right: 20, bottom: 0, left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#0d2040" />
          <XAxis type="number" domain={[0, 100]} tick={{ fill: '#3d5a7a', fontSize: 8, fontFamily: 'JetBrains Mono' }} />
          <YAxis type="category" dataKey="name" tick={{ fill: '#6b8aad', fontSize: 9, fontFamily: 'JetBrains Mono' }} width={30} />
          <Tooltip contentStyle={{ background: '#0a0f1e', border: '1px solid #1e3a5f', borderRadius: 6, fontSize: 11 }} />
          <Bar dataKey="Kapasite" fill={sim ? '#ffaa00' : '#00ff88'} radius={[0, 3, 3, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function SaglikView({ sim }: { sim: boolean }) {
  const data = healthAccessData.map(h => ({
    name: h.hastane.split(' ')[0],
    Süre: sim ? h.sim : h.normal,
  }));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: '#3d5a7a' }}>
        HASTANE ERİŞİM SÜRELERİ (dk)
      </div>
      <ResponsiveContainer width="100%" height={150}>
        <BarChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: -20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#0d2040" />
          <XAxis dataKey="name" tick={{ fill: '#3d5a7a', fontSize: 8, fontFamily: 'JetBrains Mono' }} />
          <YAxis tick={{ fill: '#3d5a7a', fontSize: 8, fontFamily: 'JetBrains Mono' }} />
          <Tooltip contentStyle={{ background: '#0a0f1e', border: '1px solid #1e3a5f', borderRadius: 6, fontSize: 11 }} />
          <Bar dataKey="Süre" fill={sim ? '#ff3b3b' : '#0084ff'} radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function AsayisView({ sim }: { sim: boolean }) {
  const data = responseTimeData.map(r => ({
    bölge: r.bölge,
    Normal: r.normal,
    Simülasyon: r.sim,
  }));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: '#3d5a7a' }}>
        BÖLGESEL MÜDAHALE SÜRESİ (dk)
      </div>
      <ResponsiveContainer width="100%" height={150}>
        <BarChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: -20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#0d2040" />
          <XAxis dataKey="bölge" tick={{ fill: '#3d5a7a', fontSize: 8, fontFamily: 'JetBrains Mono' }} />
          <YAxis tick={{ fill: '#3d5a7a', fontSize: 8, fontFamily: 'JetBrains Mono' }} />
          <Tooltip contentStyle={{ background: '#0a0f1e', border: '1px solid #1e3a5f', borderRadius: 6, fontSize: 11 }} />
          <Legend wrapperStyle={{ fontSize: 9, color: '#6b8aad' }} />
          <Bar dataKey="Normal" fill="#0084ff" radius={[3, 3, 0, 0]} />
          {sim && <Bar dataKey="Simülasyon" fill="#ff3b3b" radius={[3, 3, 0, 0]} />}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function TopluTasimaView({ sim }: { sim: boolean }) {
  const data = transitLines.map(t => ({
    hat: t.hat,
    Yolcu: t.yolcu,
    Durum: sim ? t.sim : t.normal,
  }));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: '#3d5a7a' }}>
        HAT YOLCU DOLULUK (kişi)
      </div>
      <ResponsiveContainer width="100%" height={150}>
        <BarChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: -20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#0d2040" />
          <XAxis dataKey="hat" tick={{ fill: '#3d5a7a', fontSize: 9, fontFamily: 'JetBrains Mono' }} />
          <YAxis tick={{ fill: '#3d5a7a', fontSize: 8, fontFamily: 'JetBrains Mono' }} />
          <Tooltip contentStyle={{ background: '#0a0f1e', border: '1px solid #1e3a5f', borderRadius: 6, fontSize: 11 }} />
          <Bar dataKey="Yolcu" fill={sim ? '#ffaa00' : '#0084ff'} radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

// ─── Mimari katman görünümü ───────────────────────────────────────────────────
function MimariView() {
  const layerSources: Record<number, string[]> = {
    1: ['CBS', 'ERP', 'E-Belediye', 'BUSKİ', 'AFAD', 'Meteoroloji', 'Trafik Sensörleri', 'IoT Kameralar'],
    2: ['API Gateway', 'Event Bus', 'Kafka', 'RabbitMQ', 'ETL', 'MDM', 'ESB'],
    3: ['Postgres', 'Object Storage', 'Elasticsearch', 'Data Lake', 'Data Warehouse', 'Graph DB', 'Time Series DB'],
    4: ['YZ Motoru', 'Makine Öğrenmesi', 'Tahminleme', 'Anomali Tespiti', 'Optimizasyon'],
    5: ['9 Fonksiyonel Alan Masası', 'GIS Görselleştirme', 'Dashboard', 'Mobil Uygulama', 'API'],
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {layers.map(l => (
        <div key={l.id} style={{
          background: 'rgba(10,15,30,0.8)',
          border: `1px solid ${l.ready ? 'rgba(0,255,136,0.3)' : 'rgba(30,58,95,0.5)'}`,
          borderRadius: 8,
          padding: '10px 14px',
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 16 }}>{l.icon}</span>
            <span style={{
              fontFamily: "'Exo 2', sans-serif",
              fontSize: 12, fontWeight: 600,
              color: l.ready ? '#c8d8f0' : '#6b8aad',
            }}>
              Katman {l.id}: {l.name}
            </span>
            <span style={{
              marginLeft: 'auto',
              padding: '2px 8px',
              borderRadius: 10,
              fontSize: 9,
              fontFamily: "'JetBrains Mono', monospace",
              background: l.ready ? 'rgba(0,255,136,0.1)' : 'rgba(30,58,95,0.4)',
              color: l.ready ? '#00ff88' : '#3d5a7a',
              border: `1px solid ${l.ready ? 'rgba(0,255,136,0.3)' : '#1e3a5f'}`,
            }}>
              {l.ready ? '● HAZIR' : '○ HAZIRLANMADI'}
            </span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {layerSources[l.id]?.map(src => (
              <span key={src} style={{
                padding: '2px 7px',
                background: 'rgba(0,212,255,0.06)',
                border: '1px solid rgba(30,58,95,0.6)',
                borderRadius: 4,
                fontSize: 9,
                fontFamily: "'JetBrains Mono', monospace",
                color: '#6b8aad',
              }}>
                {src}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Senaryo genel bakış ──────────────────────────────────────────────────────
function SenaryoView() {
  const { isSimulating } = useSimStore();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{
        background: 'rgba(0,132,255,0.06)',
        border: '1px solid rgba(0,132,255,0.3)',
        borderRadius: 8, padding: '12px 16px',
      }}>
        <div style={{
          fontFamily: "'Orbitron', monospace",
          fontSize: 11, color: '#00d4ff',
          letterSpacing: '0.15em', marginBottom: 6,
        }}>
          SENARYO 1 — SABAH KOORDİNASYON TOPLANTISI
        </div>
        <div style={{
          fontFamily: "'Exo 2', sans-serif",
          fontSize: 12, color: '#6b8aad', lineHeight: 1.6,
        }}>
          Saat: 08:30 · Katılımcılar: Belediye Başkanı, Vali, Genel Sekreter ve ilgili birim yöneticileri
        </div>
      </div>

      <div style={{
        background: 'rgba(255,170,0,0.06)',
        border: '1px solid rgba(255,170,0,0.3)',
        borderRadius: 8, padding: '12px 16px',
        display: 'flex', gap: 12, alignItems: 'flex-start',
      }}>
        <span style={{ fontSize: 22 }}>🤖</span>
        <div>
          <div style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 9, color: '#ffaa00',
            letterSpacing: '0.1em', marginBottom: 4,
          }}>
            YAPAY ZEKA UYARISI
          </div>
          <div style={{
            fontFamily: "'Exo 2', sans-serif",
            fontSize: 12, color: '#ffcc88', lineHeight: 1.5,
          }}>
            "Önümüzdeki 6 saat içerisinde şehir genelinde{' '}
            <strong style={{ color: '#ffaa00' }}>55 mm yağış</strong> beklenmektedir."
          </div>
        </div>
      </div>

      <div style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 9, color: '#3d5a7a', marginTop: 4,
      }}>
        8 FARKLI VERİ KATMANI ANALİZ EDİLİYOR
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {analyses.map(a => (
          <div key={a.id} style={{
            background: 'rgba(10,15,30,0.8)',
            border: '1px solid rgba(30,58,95,0.5)',
            borderRadius: 6, padding: '8px 10px',
            display: 'flex', gap: 8, alignItems: 'center',
          }}>
            <span style={{ fontSize: 16 }}>{a.icon}</span>
            <span style={{
              fontFamily: "'Exo 2', sans-serif",
              fontSize: 10, color: '#6b8aad', lineHeight: 1.3,
            }}>
              {a.title}
            </span>
          </div>
        ))}
      </div>

      {!isSimulating && (
        <div style={{
          marginTop: 8, padding: '10px 14px',
          background: 'rgba(0,212,255,0.04)',
          border: '1px solid rgba(0,212,255,0.2)',
          borderRadius: 6,
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 10, color: '#3d5a7a', textAlign: 'center',
        }}>
          ▶ Simülasyonu başlatmak için "CANLANDIR" butonuna basın
        </div>
      )}
    </div>
  );
}

// ─── Main router component ────────────────────────────────────────────────────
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
    <div style={{ height: '100%', overflowY: 'auto', paddingBottom: 12 }}>
      <SectionHeader icon="🏗️" title="AKILLI ŞEHİR REFERANS MİMARİSİ" />
      <MimariView />
    </div>
  );

  if (selectedAnalysis === 'senaryo') return (
    <div style={{ height: '100%', overflowY: 'auto', paddingBottom: 12 }}>
      <SectionHeader icon="⏰" title="SENARYO 1 — SABAH KOORDİNASYONU" />
      <SenaryoView />
    </div>
  );

  if (!analiz) return null;

  const metricSim = sim;

  return (
    <div style={{ height: '100%', overflowY: 'auto', paddingBottom: 12 }}>
      <SectionHeader icon={analiz.icon} title={analiz.title.toUpperCase()} subtitle={analiz.subtitle} />

      {/* Alert banner */}
      <div style={{ marginBottom: 12 }}>
        <AlertBanner
          text={metricSim ? analiz.alertSim : analiz.alertNormal}
          level={metricSim ? analiz.alertLevel : 'low'}
        />
      </div>

      {/* Metric cards */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
        {analiz.metrics.map(m => (
          <MetricCard
            key={m.label}
            label={m.label}
            value={metricSim ? m.sim : m.normal}
            unit={m.unit}
            highlight={metricSim && m.sim !== m.normal}
          />
        ))}
      </div>

      {/* Chart */}
      {renderChart()}

      {/* Data sources */}
      <div style={{ marginTop: 12 }}>
        <div style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 9, color: '#3d5a7a',
          marginBottom: 6, letterSpacing: '0.1em',
        }}>
          VERİ KAYNAKLARI
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
          {analiz.sources.map(s => (
            <span key={s} style={{
              padding: '2px 8px',
              background: 'rgba(0,212,255,0.04)',
              border: '1px solid rgba(30,58,95,0.5)',
              borderRadius: 4,
              fontSize: 9,
              fontFamily: "'JetBrains Mono', monospace",
              color: '#3d5a7a',
            }}>
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function SectionHeader({ icon, title, subtitle }: { icon: string; title: string; subtitle?: string }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
        <span style={{ fontSize: 18 }}>{icon}</span>
        <span style={{
          fontFamily: "'Orbitron', monospace",
          fontSize: 11, fontWeight: 700,
          color: '#00d4ff', letterSpacing: '0.1em',
        }}>
          {title}
        </span>
      </div>
      {subtitle && (
        <div style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 9, color: '#3d5a7a',
          paddingLeft: 26, letterSpacing: '0.05em',
        }}>
          {subtitle}
        </div>
      )}
      <div style={{ height: 1, background: 'linear-gradient(90deg, rgba(0,212,255,0.3), transparent)', marginTop: 8 }} />
    </div>
  );
}