import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { nanoid } from 'nanoid';
import type { Player, Formation, Lineup } from './types';

interface AppState {
  players: Player[];
  formations: Formation[];
  lineups: Lineup[];
  // player actions
  addPlayer: (input: Omit<Player, 'id'>) => void;
  updatePlayer: (id: string, updates: Partial<Omit<Player, 'id'>>) => void;
  deletePlayer: (id: string) => void;
  // formation actions
  addFormation: (input: Omit<Formation, 'id'>) => string;
  updateFormation: (id: string, updates: Partial<Omit<Formation, 'id'>>) => void;
  deleteFormation: (id: string) => void;
  // lineup actions
  addLineup: (name: string, formationId: string) => string;
  updateLineupAssignment: (lineupId: string, slotId: string, playerId?: string) => void;
  setLineupBench: (lineupId: string, bench: string[]) => void;
  deleteLineup: (id: string) => void;
}

const defaultFormations: Formation[] = [
  {
    id: '433',
    name: '4-3-3',
    slots: [
      // Back line
      { id: 'GK', label: 'GK', xPercent: 50, yPercent: 95 },
      { id: 'LB', label: 'LB', xPercent: 20, yPercent: 75 },
      { id: 'LCB', label: 'CB', xPercent: 40, yPercent: 75 },
      { id: 'RCB', label: 'CB', xPercent: 60, yPercent: 75 },
      { id: 'RB', label: 'RB', xPercent: 80, yPercent: 75 },
      // Midfield
      { id: 'LCM', label: 'CM', xPercent: 35, yPercent: 55 },
      { id: 'CM', label: 'CM', xPercent: 50, yPercent: 50 },
      { id: 'RCM', label: 'CM', xPercent: 65, yPercent: 55 },
      // Attack
      { id: 'LW', label: 'LW', xPercent: 25, yPercent: 30 },
      { id: 'ST', label: 'ST', xPercent: 50, yPercent: 25 },
      { id: 'RW', label: 'RW', xPercent: 75, yPercent: 30 },
    ],
  },
  {
    id: '442',
    name: '4-4-2',
    slots: [
      { id: 'GK', label: 'GK', xPercent: 50, yPercent: 95 },
      { id: 'LB', label: 'LB', xPercent: 20, yPercent: 75 },
      { id: 'LCB', label: 'CB', xPercent: 40, yPercent: 75 },
      { id: 'RCB', label: 'CB', xPercent: 60, yPercent: 75 },
      { id: 'RB', label: 'RB', xPercent: 80, yPercent: 75 },
      { id: 'LM', label: 'LM', xPercent: 25, yPercent: 55 },
      { id: 'LCM', label: 'CM', xPercent: 40, yPercent: 55 },
      { id: 'RCM', label: 'CM', xPercent: 60, yPercent: 55 },
      { id: 'RM', label: 'RM', xPercent: 75, yPercent: 55 },
      { id: 'LST', label: 'ST', xPercent: 40, yPercent: 30 },
      { id: 'RST', label: 'ST', xPercent: 60, yPercent: 30 },
    ],
  },
];

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      players: [],
      formations: defaultFormations,
      lineups: [],
      addPlayer: (input) =>
        set((state) => ({ players: [...state.players, { id: nanoid(), ...input }] })),
      updatePlayer: (id, updates) =>
        set((state) => ({
          players: state.players.map((p) => (p.id === id ? { ...p, ...updates } : p)),
        })),
      deletePlayer: (id) =>
        set((state) => ({ players: state.players.filter((p) => p.id !== id) })),

      addFormation: (input) => {
        const id = nanoid();
        set((state) => ({ formations: [...state.formations, { id, ...input }] }));
        return id;
      },
      updateFormation: (id, updates) =>
        set((state) => ({
          formations: state.formations.map((f) => (f.id === id ? { ...f, ...updates } : f)),
        })),
      deleteFormation: (id) =>
        set((state) => ({ formations: state.formations.filter((f) => f.id !== id) })),

      addLineup: (name, formationId) => {
        const formation = get().formations.find((f) => f.id === formationId);
        if (!formation) throw new Error('Formation not found');
        const id = nanoid();
        const assignments = formation.slots.map((s) => ({ slotId: s.id }));
        const lineup: Lineup = { id, name, formationId, assignments, bench: [] };
        set((state) => ({ lineups: [...state.lineups, lineup] }));
        return id;
      },
      updateLineupAssignment: (lineupId, slotId, playerId) =>
        set((state) => ({
          lineups: state.lineups.map((l) =>
            l.id === lineupId
              ? {
                  ...l,
                  assignments: l.assignments.map((a) =>
                    a.slotId === slotId ? { ...a, playerId } : a,
                  ),
                }
              : l,
          ),
        })),
      setLineupBench: (lineupId, bench) =>
        set((state) => ({
          lineups: state.lineups.map((l) => (l.id === lineupId ? { ...l, bench } : l)),
        })),
      deleteLineup: (id) => set((state) => ({ lineups: state.lineups.filter((l) => l.id !== id) })),
    }),
    { name: 'soccer-linemate-store' },
  ),
);
