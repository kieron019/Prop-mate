import type { Formation, Player } from '../types';

interface PitchProps {
  formation: Formation;
  assignments: { [slotId: string]: Player | undefined };
}

export default function Pitch({ formation, assignments }: PitchProps) {
  return (
    <div id="pitch-export" className="relative aspect-[2/3] w-full max-w-[480px] rounded-xl border bg-green-700 mx-auto" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
      {/* Halfway line */}
      <div className="absolute left-0 top-1/2 h-px w-full bg-white/50" />
      {/* Center circle */}
      <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/50" />

      {formation.slots.map((slot) => {
        const player = assignments[slot.id];
        return (
          <div
            key={slot.id}
            className="absolute -translate-x-1/2 -translate-y-1/2 text-center"
            style={{ left: `${slot.xPercent}%`, top: `${slot.yPercent}%` }}
          >
            <div className="rounded-full bg-white/90 text-xs px-2 py-1">
              <div className="font-semibold">{slot.label}</div>
              {player && <div className="text-gray-700 whitespace-nowrap">{player.number ? `#${player.number} ` : ''}{player.name}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
