export type PlayerPosition =
  | 'GK'
  | 'LB'
  | 'CB'
  | 'RB'
  | 'LWB'
  | 'RWB'
  | 'CDM'
  | 'CM'
  | 'CAM'
  | 'LM'
  | 'RM'
  | 'LW'
  | 'RW'
  | 'ST';

export interface Player {
  id: string;
  name: string;
  number?: number;
  preferredPositions: PlayerPosition[];
}

export interface FormationSlot {
  id: string;
  label: string; // e.g., "ST", "CM"
  xPercent: number; // 0..100 from left
  yPercent: number; // 0..100 from top
}

export interface Formation {
  id: string;
  name: string; // e.g., "4-3-3"
  slots: FormationSlot[];
}

export interface LineupAssignment {
  slotId: string;
  playerId?: string;
}

export interface Lineup {
  id: string;
  name: string;
  formationId: string;
  assignments: LineupAssignment[];
  bench: string[]; // playerIds
}
