import { create } from 'zustand';

function generatePassId() {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `LGH-666-${num}`;
}

export const useHellStore = create((set) => ({
  // Audio feedback toggle (Web Audio API ticks/chimes — muted by default)
  audioMuted: true,
  toggleAudioMuted: () => set((state) => ({ audioMuted: !state.audioMuted })),

  // Dusk (0) <-> Midnight (100) Ambience slider value
  ambienceLevel: 35,
  setAmbienceLevel: (value) => set({ ambienceLevel: Math.max(0, Math.min(100, Number(value))) }),

  // Selected Roulette Sin Package
  lockedFate: {
    id: 'backbencher-express',
    label: 'Backbencher Express',
    code: 'SIN-01',
    perk: 'Skip moral customs + bottom-row lava lounge access',
    bonus: '-₹1,00,000',
  },
  setLockedFate: (fate) =>
    set((state) => ({
      lockedFate: fate,
      ticket: {
        ...state.ticket,
        sinPackage: fate.label,
        ticketId: generatePassId(),
      },
    })),

  // Interactive Boarding Pass State
  ticket: {
    ticketId: 'LGH-666-4209',
    passengerName: 'CHINTU SHARMA',
    pettySin: 'Left texts on Seen',
    customSin: '',
    sinPackage: 'Backbencher Express',
    departureDate: '2099-10-31',
    preferredWing: 'Lava View',
    fare: '-₹1,00,000',
    recipientRule: 'DEPARTED SOUL ONLY — STRICTLY NO FAMILY NOMINEE',
  },

  updateTicket: (patch) =>
    set((state) => ({
      ticket: {
        ...state.ticket,
        ...patch,
      },
    })),

  regenerateTicketId: () =>
    set((state) => ({
      ticket: {
        ...state.ticket,
        ticketId: generatePassId(),
      },
    })),

  // Realms Explorer selected zone
  activeZoneId: 'saitan-gate',
  setActiveZoneId: (id) => set({ activeZoneId: id }),

  // Route transition overlay trigger
  isTransitioning: false,
  transitionStamp: 'SAITAN GALI // TERMINAL',
  triggerTransition: (stamp = 'SAITAN GALI // TERMINAL') =>
    set({ isTransitioning: true, transitionStamp: stamp }),
  endTransition: () => set({ isTransitioning: false }),
}));
