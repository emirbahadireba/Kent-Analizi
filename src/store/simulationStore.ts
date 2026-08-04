import { create } from 'zustand';
import type { PhoneNotification } from '../data/mockData';
import { phoneNotifications, actionItems } from '../data/mockData';

export type SimPhase =
  | 'idle'        // normal mod
  | 'rain'        // t=0: yağmur başlar
  | 'points'      // t=2s: harita noktaları yanar
  | 'metrics'     // t=4s: metrikler güncellenir
  | 'notify1'     // t=6s: ilk bildirim
  | 'notify2'     // t=8s: ikinci bildirim
  | 'actions'     // t=10s: aksiyon planı açılır
  | 'summary'     // t=14s: özet rapor
  | 'complete';   // t=17s: bitti

interface SimulationState {
  isSimulating: boolean;
  phase: SimPhase;
  activePoints: number[];         // yanar kırmızı nokta id'leri
  visibleNotifications: PhoneNotification[];
  highlightedActions: string[];   // aksiyon id'leri
  showSummary: boolean;
  selectedAnalysis: string;       // sidebar seçimi

  startSimulation: () => void;
  resetSimulation: () => void;
  setSelectedAnalysis: (id: string) => void;
}

let timers: ReturnType<typeof setTimeout>[] = [];

function clearTimers() {
  timers.forEach(clearTimeout);
  timers = [];
}

export const useSimStore = create<SimulationState>((set, get) => ({
  isSimulating: false,
  phase: 'idle',
  activePoints: [],
  visibleNotifications: [],
  highlightedActions: [],
  showSummary: false,
  selectedAnalysis: 'senaryo',

  startSimulation: () => {
    if (get().isSimulating) return;
    clearTimers();

    set({
      isSimulating: true,
      phase: 'rain',
      activePoints: [],
      visibleNotifications: [],
      highlightedActions: [],
      showSummary: false,
    });

    // t=2s: noktaları birer birer yak
    timers.push(setTimeout(() => {
      set({ phase: 'points' });
      const allIds = Array.from({ length: 23 }, (_, i) => i + 1);
      allIds.forEach((id, i) => {
        timers.push(setTimeout(() => {
          set(s => ({ activePoints: [...s.activePoints, id] }));
        }, i * 120));
      });
    }, 2000));

    // t=4s: metrikleri güncelle
    timers.push(setTimeout(() => {
      set({ phase: 'metrics' });
    }, 4000));

    // t=6s ve sonrası: bildirimleri sırayla ekle
    phoneNotifications.forEach(n => {
      timers.push(setTimeout(() => {
        set(s => ({ visibleNotifications: [n, ...s.visibleNotifications] }));
      }, n.delay));
    });

    // t=10s: aksiyonları sırayla vurgula
    actionItems.forEach(item => {
      timers.push(setTimeout(() => {
        set(s => ({ highlightedActions: [...s.highlightedActions, item.id] }));
        if (get().selectedAnalysis !== 'aksiyon') {
          set({ selectedAnalysis: 'aksiyon' });
        }
      }, item.delay));
    });

    // t=10s: faz
    timers.push(setTimeout(() => {
      set({ phase: 'actions' });
    }, 10000));

    // t=14s: özet rapor
    timers.push(setTimeout(() => {
      set({ phase: 'summary', showSummary: true });
    }, 14000));

    // t=17s: tamamlandı
    timers.push(setTimeout(() => {
      set({ phase: 'complete' });
    }, 17000));
  },

  resetSimulation: () => {
    clearTimers();
    set({
      isSimulating: false,
      phase: 'idle',
      activePoints: [],
      visibleNotifications: [],
      highlightedActions: [],
      showSummary: false,
    });
  },

  setSelectedAnalysis: (id) => set({ selectedAnalysis: id }),
}));