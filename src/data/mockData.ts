// ─── Bursa Kent Zeka Merkezi — Mock Data ──────────────────────────────────────

export interface RiskPoint {
  id: number;
  x: number; // -1 to 1 normalized grid
  z: number;
  label: string;
  district: string;
}

export const riskPoints: RiskPoint[] = [
  { id: 1,  x: -0.72, z: -0.45, label: "Acemler Kavşağı",      district: "Osmangazi" },
  { id: 2,  x: -0.55, z: -0.28, label: "Setbaşı Alt Geçit",    district: "Osmangazi" },
  { id: 3,  x: -0.38, z: -0.60, label: "Uludağ Cad. Kavşağı",  district: "Osmangazi" },
  { id: 4,  x: -0.20, z: -0.40, label: "Balat Köprüsü",        district: "Osmangazi" },
  { id: 5,  x:  0.05, z: -0.55, label: "Nilüfer Çayı Geçişi",  district: "Nilüfer"   },
  { id: 6,  x:  0.22, z: -0.30, label: "Fethiye Cad.",         district: "Nilüfer"   },
  { id: 7,  x:  0.40, z: -0.48, label: "İnegöl Yolu Alt Geçit",district: "Nilüfer"   },
  { id: 8,  x:  0.58, z: -0.22, label: "Organize Sanayi Giriş",district: "Nilüfer"   },
  { id: 9,  x:  0.72, z: -0.42, label: "Şeker Fabrikası Yolu", district: "Yıldırım"  },
  { id: 10, x: -0.65, z:  0.10, label: "Mudanya Yolu km 3",    district: "Osmangazi" },
  { id: 11, x: -0.48, z:  0.28, label: "Kükürtlü Cad.",        district: "Osmangazi" },
  { id: 12, x: -0.30, z:  0.15, label: "Yeşil Türbe Çevresi",  district: "Osmangazi" },
  { id: 13, x: -0.12, z:  0.35, label: "Bursa Otogarı",        district: "Osmangazi" },
  { id: 14, x:  0.08, z:  0.20, label: "Görükle Kavşağı",      district: "Nilüfer"   },
  { id: 15, x:  0.28, z:  0.40, label: "Beşevler Metro İstasyonu", district: "Nilüfer" },
  { id: 16, x:  0.45, z:  0.10, label: "Cumhuriyet Cad.",      district: "Yıldırım"  },
  { id: 17, x:  0.62, z:  0.30, label: "Santral Garaj",        district: "Yıldırım"  },
  { id: 18, x:  0.78, z:  0.08, label: "Yıldırım Merkez",      district: "Yıldırım"  },
  { id: 19, x: -0.80, z:  0.50, label: "Karacabey Yolu",       district: "Osmangazi" },
  { id: 20, x: -0.50, z:  0.62, label: "Hasanağa Deresi",      district: "Nilüfer"   },
  { id: 21, x: -0.15, z:  0.68, label: "Görükle Sanayi",       district: "Nilüfer"   },
  { id: 22, x:  0.18, z:  0.72, label: "Demirtaş OSB Girişi",  district: "Yıldırım"  },
  { id: 23, x:  0.55, z:  0.65, label: "Kestel Yolu",          district: "Yıldırım"  },
];

// ─── Yağış Geçmiş Verisi (15 yıl) ──────────────────────────────────────────
export const rainfallHistory = [
  { year: "2010", value: 38, simValue: 38 },
  { year: "2011", value: 42, simValue: 42 },
  { year: "2012", value: 29, simValue: 29 },
  { year: "2013", value: 51, simValue: 51 },
  { year: "2014", value: 34, simValue: 34 },
  { year: "2015", value: 47, simValue: 47 },
  { year: "2016", value: 39, simValue: 39 },
  { year: "2017", value: 58, simValue: 58 },
  { year: "2018", value: 43, simValue: 43 },
  { year: "2019", value: 35, simValue: 35 },
  { year: "2020", value: 62, simValue: 62 },
  { year: "2021", value: 44, simValue: 44 },
  { year: "2022", value: 49, simValue: 49 },
  { year: "2023", value: 37, simValue: 37 },
  { year: "2024", value: 41, simValue: 41 },
  { year: "2025", value: 33, simValue: 33 },
  { year: "Bugün", value: 12, simValue: 55 },
];

// ─── Trafik Yoğunluk Verisi ─────────────────────────────────────────────────
export const trafficData = [
  { time: "06:00", normal: 18, sim: 18 },
  { time: "07:00", normal: 42, sim: 42 },
  { time: "07:30", normal: 61, sim: 61 },
  { time: "08:00", normal: 74, sim: 74 },
  { time: "08:30", normal: 68, sim: 91 },
  { time: "09:00", normal: 55, sim: 98 },
  { time: "09:30", normal: 48, sim: 95 },
  { time: "10:00", normal: 44, sim: 87 },
];

// ─── Pompa Durumu ────────────────────────────────────────────────────────────
export const pumpStatus = [
  { name: "Pompa 1 – Nilüfer", normal: 88, sim: 28 },
  { name: "Pompa 2 – Setbaşı", normal: 79, sim: 31 },
  { name: "Pompa 3 – Acemler", normal: 91, sim: 74 },
  { name: "Pompa 4 – Yıldırım", normal: 84, sim: 69 },
];

// ─── Toplu Taşıma Hat Etki ──────────────────────────────────────────────────
export const transitLines = [
  { hat: "38A", normal: 0, sim: 1, yolcu: 4200, tip: "Otobüs" },
  { hat: "42", normal: 0, sim: 1, yolcu: 3800, tip: "Otobüs" },
  { hat: "56", normal: 0, sim: 1, yolcu: 5100, tip: "Otobüs" },
  { hat: "71", normal: 0, sim: 1, yolcu: 2900, tip: "Otobüs" },
  { hat: "M1", normal: 0, sim: 1, yolcu: 12000, tip: "Metro" },
  { hat: "M2", normal: 0, sim: 1, yolcu: 8400, tip: "Metro" },
  { hat: "T1", normal: 0, sim: 1, yolcu: 6200, tip: "Tramvay" },
];

// ─── Sağlık Ulaşım Süresi ───────────────────────────────────────────────────
export const healthAccessData = [
  { hastane: "Uludağ Üni. Hastanesi", normal: 12, sim: 23, birim: "dk" },
  { hastane: "Bursa Şehir Hastanesi", normal: 8,  sim: 14, birim: "dk" },
  { hastane: "Acıbadem Bursa",        normal: 11, sim: 19, birim: "dk" },
  { hastane: "Çekirge Devlet",        normal: 9,  sim: 16, birim: "dk" },
];

// ─── Asayiş Müdahale Süresi ─────────────────────────────────────────────────
export const responseTimeData = [
  { bölge: "Osmangazi", normal: 7, sim: 14 },
  { bölge: "Nilüfer",   normal: 6, sim: 11 },
  { bölge: "Yıldırım",  normal: 8, sim: 26 },
  { bölge: "Mudanya",   normal: 12, sim: 18 },
];

// ─── Hava Durumu Widget ──────────────────────────────────────────────────────
export const weatherNormal = {
  temp: 22,
  humidity: 58,
  wind: 14,
  rainfall: 12,
  forecast: "Hafif yağışlı",
  risk: "DÜŞÜK",
};

export const weatherSim = {
  temp: 17,
  humidity: 91,
  wind: 32,
  rainfall: 55,
  forecast: "Şiddetli yağış",
  risk: "KRİTİK",
};

// ─── Analiz Kartları ─────────────────────────────────────────────────────────
export interface AnalysisCard {
  id: string;
  title: string;
  icon: string;
  subtitle: string;
  metrics: { label: string; normal: string; sim: string; unit?: string }[];
  alertNormal: string;
  alertSim: string;
  alertLevel: "low" | "medium" | "high" | "critical";
  sources: string[];
}

export const analyses: AnalysisCard[] = [
  {
    id: "altyapi",
    title: "Altyapı Veri Analizi",
    icon: "🌊",
    subtitle: "Meteoroloji & BUSKİ Altyapısı",
    metrics: [
      { label: "Su Baskını Risk Noktası", normal: "4", sim: "23", unit: "nokta" },
      { label: "Baskın İhtimali", normal: "%8", sim: "%24", unit: "" },
      { label: "Yağış Tahmini", normal: "12 mm", sim: "55 mm", unit: "" },
    ],
    alertNormal: "Sistem normal. Baskın riski düşük.",
    alertSim: "23 noktada su baskını oluşma ihtimali %24",
    alertLevel: "high",
    sources: ["Meteoroloji Verisi", "BUSKİ Altyapısı", "Mazgal Konumları", "Eğim Modeli"],
  },
  {
    id: "demografik",
    title: "Demografik Risk Analizi",
    icon: "👥",
    subtitle: "CBS & Nüfus Verileri",
    metrics: [
      { label: "Risk Altındaki Vatandaş", normal: "12.000", sim: "180.000", unit: "kişi" },
      { label: "Etkilenen Okul",         normal: "1",    sim: "12",       unit: "adet" },
      { label: "Etkilenen Hastane",      normal: "0",    sim: "3",        unit: "adet" },
    ],
    alertNormal: "Kritik bir etki bölgesi tespit edilmedi.",
    alertSim: "12 okul, 3 hastane, 180.000 vatandaş risk altında",
    alertLevel: "critical",
    sources: ["CBS Katmanı", "Nüfus Sistemi", "Adres Verisi", "Bina Kat Sayısı"],
  },
  {
    id: "trafik",
    title: "Trafik Tahmin Analizi",
    icon: "🚦",
    subtitle: "Trafik Sensörleri & Kamera Görüntüleri",
    metrics: [
      { label: "Acemler Kavşağı",     normal: "Normal Akış", sim: "40 dk'da Kilitlenme", unit: "" },
      { label: "Ortalama Gecikme",    normal: "4 dk", sim: "22 dk", unit: "" },
      { label: "Trafik Yoğunluğu",   normal: "%68", sim: "%96", unit: "" },
    ],
    alertNormal: "Trafik akışı normal seyrediyor.",
    alertSim: "Acemler Kavşağı 40 dakika içinde kilitlenecek",
    alertLevel: "high",
    sources: ["Trafik Modeli (5 yıl)", "Trafik Sensörleri", "Google Trafik API", "BURULAŞ", "Kamera Görüntüleri"],
  },
  {
    id: "toplu-tasima",
    title: "Toplu Taşıma Analizi",
    icon: "🚌",
    subtitle: "BURULAŞ & Raylı Sistem",
    metrics: [
      { label: "Etkilenen Hat",      normal: "0",      sim: "17",      unit: "hat" },
      { label: "Etkilenen Yolcu",    normal: "—",      sim: "68.000",  unit: "kişi" },
      { label: "Metro Kapasitesi",   normal: "%72",    sim: "%100+",   unit: "" },
    ],
    alertNormal: "Toplu taşıma normal sefer düzeninde.",
    alertSim: "17 hat etkilenecek, 68.000 yolcu",
    alertLevel: "high",
    sources: ["Otobüs Güzergahları", "Raylı Sistem", "Durak Yoğunluğu"],
  },
  {
    id: "altyapi-risk",
    title: "Altyapı Risk Analizi",
    icon: "⚡",
    subtitle: "BUSKİ SCADA & Pompa İstasyonları",
    metrics: [
      { label: "Pompa Arıza Riski",     normal: "%12", sim: "%72", unit: "" },
      { label: "Kritik Pompa",          normal: "0",   sim: "2",   unit: "adet" },
      { label: "Su Debisi Sapması",     normal: "%3",  sim: "%38", unit: "" },
    ],
    alertNormal: "Pompa istasyonları nominal kapasitede.",
    alertSim: "2 pompanın arıza riski %72",
    alertLevel: "critical",
    sources: ["BUSKİ", "SCADA", "Pompa İstasyonları", "Elektrik Kesinti Riski"],
  },
  {
    id: "asayis",
    title: "Asayiş & Müdahale Analizi",
    icon: "🚔",
    subtitle: "Geçmiş Olaylar & Personel Konumları",
    metrics: [
      { label: "Yıldırım Müdahale Süresi", normal: "8 dk", sim: "26 dk", unit: "" },
      { label: "Ek Personel İhtiyacı",     normal: "0",    sim: "145",   unit: "kişi" },
      { label: "Araç Yeniden Konuşlanma",  normal: "—",    sim: "12",    unit: "araç" },
    ],
    alertNormal: "Müdahale kapasitesi yeterli.",
    alertSim: "Yıldırım bölgesinde ulaşım süresi 18 dk çıkıyor",
    alertLevel: "medium",
    sources: ["Geçmiş Olaylar", "Personel", "Araç Konumları", "Trafik"],
  },
  {
    id: "saglik",
    title: "Sağlık & Acil Durum Analizi",
    icon: "🏥",
    subtitle: "112 & Hastane Erişim Süreleri",
    metrics: [
      { label: "Uludağ Üni. Hastanesi Erişim", normal: "12 dk", sim: "23 dk", unit: "" },
      { label: "Ambulans Yanıt Süresi",         normal: "7 dk",  sim: "15 dk", unit: "" },
      { label: "Acil Servis Doluluk",           normal: "%61",   sim: "%89",   unit: "" },
    ],
    alertNormal: "Hastane erişimi normal.",
    alertSim: "Uludağ Üniversitesi ulaşım süresi 11 dk uzuyor",
    alertLevel: "high",
    sources: ["Sağlık / 112", "Hastaneler", "Ambulans", "Trafik"],
  },
  {
    id: "sosyal",
    title: "Sosyal Hizmetler Analizi",
    icon: "🤝",
    subtitle: "Risk Bölgesi & Savunmasız Gruplar",
    metrics: [
      { label: "75 Yaş+ Yalnız Yaşayan", normal: "—",     sim: "1.200", unit: "kişi" },
      { label: "Engelli Birey",           normal: "—",     sim: "340",   unit: "kişi" },
      { label: "Sosyal Ekip İhtiyacı",    normal: "Yok",   sim: "Acil",  unit: "" },
    ],
    alertNormal: "Sosyal hizmet talebi yok.",
    alertSim: "Sosyal destek ekipleri önceden yönlendirilsin",
    alertLevel: "medium",
    sources: ["Sosyal Hizmetler", "Risk Bölgesi", "Yalnız Yaşayan 75 Yaş Üstü"],
  },
];

// ─── Aksiyon Planı ───────────────────────────────────────────────────────────
export interface ActionItem {
  id: string;
  icon: string;
  birim: string;
  aksiyon: string;
  oncelik: "acil" | "yüksek" | "orta";
  delay: number; // ms after sim starts
}

export const actionItems: ActionItem[] = [
  { id: "a1", icon: "🚗", birim: "BURULAŞ",   aksiyon: "Acemler'e 2 adet çekici gönderilsin",              oncelik: "acil",    delay: 10000 },
  { id: "a2", icon: "💧", birim: "BUSKİ",     aksiyon: "23 noktaya müdahale ekibi konuşlandırılsın",       oncelik: "acil",    delay: 11000 },
  { id: "a3", icon: "🚒", birim: "İtfaiye",   aksiyon: "2 araç risk bölgelerine kaydırılsın",              oncelik: "acil",    delay: 12000 },
  { id: "a4", icon: "🚇", birim: "Metro",     aksiyon: "Sefer sıklığı %15 artırılsın",                     oncelik: "yüksek", delay: 13000 },
  { id: "a5", icon: "📱", birim: "SMS",       aksiyon: "Bölgedeki 180.000 vatandaşa uyarı SMS gönderilsin", oncelik: "yüksek", delay: 13500 },
  { id: "a6", icon: "📺", birim: "VMS",       aksiyon: "Tüm VMS ekranlarına acil uyarı basılsın",          oncelik: "yüksek", delay: 14000 },
  { id: "a7", icon: "🛣️", birim: "Trafik",   aksiyon: "Mudanya Yolu önleyici trafik planı devreye alınsın", oncelik: "orta",  delay: 14500 },
];

// ─── Telefon Bildirimleri ────────────────────────────────────────────────────
export interface PhoneNotification {
  id: string;
  type: "sms" | "call" | "push" | "alert";
  from: string;
  message: string;
  time: string;
  delay: number;
}

export const phoneNotifications: PhoneNotification[] = [
  { id: "n1", type: "alert",  from: "Kent Zeka Merkezi", message: "⚠️ UYARI: Şiddetli yağış uyarısı. Zorunlu olmayan yolculuklardan kaçının.",            time: "08:31", delay: 6000  },
  { id: "n2", type: "push",   from: "BUSKİ",            message: "💧 23 kritik noktada su baskını riski tespit edildi. Ekipler sahaya çıkıyor.",           time: "08:32", delay: 7000  },
  { id: "n3", type: "sms",    from: "112 Bursa",         message: "🚨 Acil durum koordinasyonu başlatıldı. Ulaşım süreleri artabilir.",                    time: "08:33", delay: 8000  },
  { id: "n4", type: "push",   from: "BURULAŞ",          message: "🚌 Metro sefer sıklığı artırıldı. Otobüs hatlarında gecikmeler yaşanabilir.",            time: "08:34", delay: 9000  },
  { id: "n5", type: "alert",  from: "Trafik Yönetim",   message: "🚦 Acemler Kavşağı kapatıldı. Alternatif güzergah: Mudanya-Çekirge.",                   time: "08:35", delay: 11000 },
  { id: "n6", type: "call",   from: "Belediye Başkanı", message: "📞 Aksiyon planı onaylandı. Tüm birimler koordineli müdahale başlatıyor.",               time: "08:36", delay: 13000 },
  { id: "n7", type: "sms",    from: "Sosyal Hizmetler", message: "🤝 Yalnız yaşayan 75 yaş üstü 1.200 kişi için destek ekibi yönlendirildi.",             time: "08:37", delay: 15000 },
];

// ─── Katman Mimarisi ─────────────────────────────────────────────────────────
export const layers = [
  { id: 1, name: "Veri Toplama",          ready: true,  icon: "📡" },
  { id: 2, name: "Veri Entegrasyon",      ready: true,  icon: "🔗" },
  { id: 3, name: "Büyük Veri Platformu",  ready: false, icon: "🗄️" },
  { id: 4, name: "Yapay Zeka & Analitik", ready: false, icon: "🤖" },
  { id: 5, name: "Sunum Katmanı",         ready: false, icon: "🖥️" },
];

// ─── Özet Rapor ──────────────────────────────────────────────────────────────
export const summaryReport = {
  ekonomikKazanim: "42 milyon TL",
  trafikAzalma: "%38",
  baskinRiskAzalma: "%61",
  mudahaleSuresiAzalma: "11 dakika",
  toplamKorunan: "88 milyon TL",
  etkilenenVatandas: "18.000",
};
