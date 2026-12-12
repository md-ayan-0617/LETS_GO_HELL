import { create } from 'zustand';
import { RELIGION_TRACKS } from '../data/hellData';

function generatePassId(realm = 'underworld') {
  const num = Math.floor(1000 + Math.random() * 9000);
  return realm === 'paradise' ? `SWG-777-${num}` : `LGH-666-${num}`;
}

export const useHellStore = create((set) => ({
  audioMuted: true,
  toggleAudioMuted: () => set((state) => ({ audioMuted: !state.audioMuted })),

  ambienceLevel: 45,
  setAmbienceLevel: (value) => set({ ambienceLevel: Math.max(0, Math.min(100, Number(value))) }),

  // Interactive hero preview focus
  heroHoverRealm: 'balanced', // 'balanced' | 'paradise' | 'underworld'
  setHeroHoverRealm: (heroHoverRealm) => set({ heroHoverRealm }),

  lockedFate: {
    id: 'backbencher-express',
    label: 'Backbencher Express',
    code: 'SIN-01',
    perk: 'Skip moral customs + last-row Khatra Mahal lounge pass.',
    bonus: '-₹1,00,000',
  },
  setLockedFate: (fate) =>
    set((state) => {
      const track = RELIGION_TRACKS.find((r) => r.id === state.ticket.religion) || RELIGION_TRACKS[0];
      const pkg = track.underworld;
      return {
        lockedFate: fate,
        ticket: {
          ...state.ticket,
          realm: pkg.realm,
          destination: pkg.destination,
          fare: pkg.fare,
          fareAction: pkg.fareAction,
          stops: pkg.stops,
          sinPackage: fate.label,
          preferredWing: fate.wing || 'Khatra Mahal Gate',
          ticketId: generatePassId('underworld'),
        },
      };
    }),

  // Unified 2-Way x 3-Religion Pre-Booking Ticket
  ticket: {
    ticketId: 'LGH-666-4209',
    religion: 'hindu',
    religionLabel: 'HINDU',
    realm: 'underworld',
    destination: 'Nark',
    fare: '-₹1,00,000',
    fareAction: 'GET IN NARK',
    stops: ['Saitan Gali Alley', 'Khatra Mahal Palace', 'Samsan-View Sunset', '-₹1L Vault'],
    passengerName: 'CHINTU SHARMA',
    pettySin: 'Left texts on Seen',
    customSin: '',
    sinPackage: 'Backbencher Express',
    departureDate: '2099-10-31',
    preferredWing: 'Khatra Mahal Gate',
  },

  selectDestination: (religionId, realmKey) =>
    set((state) => {
      const track = RELIGION_TRACKS.find((r) => r.id === religionId) || RELIGION_TRACKS[0];
      const pkg = realmKey === 'paradise' ? track.paradise : track.underworld;
      return {
        ticket: {
          ...state.ticket,
          ticketId: generatePassId(pkg.realm),
          religion: track.id,
          religionLabel: track.name,
          realm: pkg.realm,
          destination: pkg.destination,
          fare: pkg.fare,
          fareAction: pkg.fareAction,
          stops: pkg.stops,
          preferredWing:
            pkg.realm === 'paradise' ? 'Marble Cloud Suite' : 'Khatra Mahal Gate',
        },
      };
    }),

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
        ticketId: generatePassId(state.ticket.realm),
      },
    })),

  isTransitioning: false,
  transitionStamp: 'TWO-WAY AFTERLIFE TRANSIT',
  triggerTransition: (stamp = 'TWO-WAY AFTERLIFE TRANSIT') =>
    set({ isTransitioning: true, transitionStamp: stamp }),
  endTransition: () => set({ isTransitioning: false }),
}));
