import { create } from 'zustand';
import { RELIGION_TRACKS, ROUTE_TIERS } from '../data/hellData';

function generatePassId(realm = 'underworld') {
  const num = Math.floor(1000 + Math.random() * 9000);
  return realm === 'paradise' ? `JNT-777-${num}` : `LGH-666-${num}`;
}

export const useHellStore = create((set) => ({
  ambienceLevel: 45,
  setAmbienceLevel: (value) => set({ ambienceLevel: Math.max(0, Math.min(100, Number(value))) }),

  // Global Default Faith = MUSLIM ('muslim') per spec
  selectedFaith: 'muslim',
  setSelectedFaith: (selectedFaith) => set({ selectedFaith }),

  // Unified 2-Mode x 3-Religion x Route-Wise Pre-Booking Ticket (Default Muslim -> Jahannam Route H2)
  ticket: {
    ticketId: 'LGH-666-7860',
    religion: 'muslim',
    religionLabel: 'MUSLIM',
    realm: 'underworld',
    destination: 'Jahannam',
    routeId: 'h2',
    routeCode: 'Route H2',
    routeName: 'Khatra Mahal & Samsan-View Sunset Tour',
    routePerks: 'Guided Sightseeing at Khatra Mahal & Samsan Sunset + Bonus Payout on Arrival',
    fare: '-₹1,25,000',
    fareAction: 'GET IN JAHANNAM',
    stops: ROUTE_TIERS.underworld[1].stops,
    passengerName: 'CHINTU SHARMA',
    pettySin: 'Left texts on Seen',
    customSin: '',
    departureDate: '2099-10-31',
    preferredWing: 'Khatra Mahal Gate',
  },

  selectDestination: (religionId, realmKey, explicitRouteId = null) =>
    set((state) => {
      const track = RELIGION_TRACKS.find((r) => r.id === religionId) || RELIGION_TRACKS[0];
      const pkg = realmKey === 'paradise' ? track.paradise : track.underworld;
      const tierList = ROUTE_TIERS[pkg.realm];
      const chosenTier =
        tierList.find((t) => t.id === (explicitRouteId || (pkg.realm === 'paradise' ? 'p2' : 'h2'))) ||
        tierList[1];

      return {
        selectedFaith: track.id,
        ticket: {
          ...state.ticket,
          ticketId: generatePassId(pkg.realm),
          religion: track.id,
          religionLabel: track.name,
          realm: pkg.realm,
          destination: pkg.destination,
          routeId: chosenTier.id,
          routeCode: chosenTier.code,
          routeName: chosenTier.name,
          routePerks: chosenTier.perks,
          fare: chosenTier.fare,
          fareAction: pkg.realm === 'paradise' ? 'PAY UPFRONT' : `GET IN ${pkg.destination.toUpperCase()}`,
          stops: chosenTier.stops,
          preferredWing:
            pkg.realm === 'paradise' ? 'Cloud-9 Palace Suite' : 'Khatra Mahal Gate',
        },
      };
    }),

  selectRouteTier: (routeId) =>
    set((state) => {
      const realm = state.ticket.realm;
      const tierList = ROUTE_TIERS[realm];
      const chosen = tierList.find((t) => t.id === routeId) || tierList[0];
      return {
        ticket: {
          ...state.ticket,
          routeId: chosen.id,
          routeCode: chosen.code,
          routeName: chosen.name,
          routePerks: chosen.perks,
          fare: chosen.fare,
          fareAction:
            realm === 'paradise' ? 'PAY UPFRONT' : `GET IN ${state.ticket.destination.toUpperCase()}`,
          stops: chosen.stops,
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
