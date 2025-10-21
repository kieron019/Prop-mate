import { useEffect, useRef, useState } from 'react';
import { useAppStore } from '../store';

export default function MatchPage() {
  const { players, lineups, updateLineupAssignment } = useAppStore();
  const [lineupId] = useState<string>(lineups[0]?.id);
  const lineup = lineups.find((l) => l.id === lineupId);

  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isRunning) return;
    intervalRef.current = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  const format = (s: number) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

  if (!lineup) {
    return <div className="text-sm text-gray-600">Create a lineup to track a match.</div>;
  }

  const onSub = (slotId: string, playerId?: string) => {
    updateLineupAssignment(lineup.id, slotId, playerId);
  };

  return (
    <div className="space-y-4">
      <div className="rounded border bg-white p-4 flex items-center justify-between">
        <div className="text-2xl font-semibold">{format(seconds)}</div>
        <div className="space-x-2">
          <button className="btn-primary" onClick={() => setIsRunning((r) => !r)}>{isRunning ? 'Pause' : 'Start'}</button>
          <button className="btn-primary" onClick={() => { setSeconds(0); setIsRunning(false); }}>Reset</button>
        </div>
      </div>

      <div className="rounded border bg-white p-4">
        <h3 className="font-medium mb-2">Substitutions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {lineup.assignments.map((a) => (
            <div key={a.slotId} className="flex items-center justify-between rounded border p-2">
              <div className="text-sm">
                <div className="font-medium">{a.slotId}</div>
                <div className="text-gray-600">{players.find((p) => p.id === a.playerId)?.name ?? '—'}</div>
              </div>
              <select className="input w-48" value={a.playerId ?? ''} onChange={(e) => onSub(a.slotId, e.target.value || undefined)}>
                <option value="">— None —</option>
                {players.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
