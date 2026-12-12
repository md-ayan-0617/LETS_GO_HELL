import { create } from 'zustand';
import { RELIGION_TRACKS } from '../data/hellData';

function generatePassId(realm = 'underworld') {
  const num = Math.floor(1000 + Math.random() * 9000);
  return realm === 'paradise' ? `SWG-777-${num}` : `LGH-666-${num}`;
}

export const useHellStore = create((set) => ({
  ambienceLevel: 45,
  setAmbienceLevel: (value) => set({ ambienceLevel: Math.max(0, Math.min(100, Number(value))) }),

  // Unified 2-Mode x 3-Religion Pre-Booking Ticket
  ticket: {
    ticketId: 'LGH-666-4209',
    religion: 'hindu',
    religionLabel: 'HINDU',
    realm: 'underworld',
    destination: 'Nark',
    fare: '-₹1,00,000',
    fareAction: 'GET IN NARK',
    stops: [
      'Saitan Gali Night Alley',
      'Khatra Mahal Palace Tour',
      'Samsan-View Sunset Overlook',
      'Departed-Only -₹1L Vault',
    ],
    passengerName: 'CHINTU SHARMA',
    pettySin: 'Left texts on Seen',
    customSin: '',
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
            pkg.realm === 'paradise' ? 'Cloud-9 Palace Suite' : 'Khatra Mahal Gate',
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
  transitionStamp: 'AFTERLIFE TRANSIT DISPATCH',
  triggerTransition: (stamp = 'AFTERLIFE TRANSIT DISPATCH') =>
    set({ isTransitioning: true, transitionStamp: stamp }),
  endTransition: () => set({ isTransitioning: false }),
}));
