import { useMemo, useState } from 'react';
import { useAppStore } from '../store';
import Pitch from '../components/Pitch';
import ExportImageButton from '../components/ExportImageButton';

export default function LineupPage() {
  const { players, formations, lineups, addLineup, updateLineupAssignment } = useAppStore();
  const [selectedFormationId, setSelectedFormationId] = useState(formations[0]?.id ?? '433');
  const [lineupName, setLineupName] = useState('My Lineup');
  const [currentLineupId, setCurrentLineupId] = useState<string | undefined>(undefined);

  const currentLineup = lineups.find((l) => l.id === currentLineupId);
  const formation = formations.find((f) => f.id === (currentLineup?.formationId ?? selectedFormationId));

  const assignmentsMap = useMemo(() => {
    const map: Record<string, any> = {};
    if (!currentLineup) return map;
    for (const a of currentLineup.assignments) {
      map[a.slotId] = players.find((p) => p.id === a.playerId);
    }
    return map;
  }, [currentLineup, players]);

  const create = () => {
    if (!selectedFormationId) return;
    const id = addLineup(lineupName || 'Lineup', selectedFormationId);
    setCurrentLineupId(id);
  };

  const assign = (slotId: string, playerId?: string) => {
    if (!currentLineup) return;
    updateLineupAssignment(currentLineup.id, slotId, playerId);
  };

  if (!formation) {
    return <div className="text-center text-gray-500">No formation available.</div>;
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-4">
        <div className="rounded border bg-white p-4 space-y-3">
          <div className="flex items-end gap-3">
            <div className="flex-1">
              <label className="block text-sm text-gray-600">Lineup name</label>
              <input className="input" value={lineupName} onChange={(e) => setLineupName(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm text-gray-600">Formation</label>
              <select className="input" value={selectedFormationId} onChange={(e) => setSelectedFormationId(e.target.value)}>
                {formations.map((f) => (
                  <option key={f.id} value={f.id}>{f.name}</option>
                ))}
              </select>
            </div>
            <button onClick={create} className="btn-primary">Create</button>
          </div>

          {currentLineup && (
            <div className="text-sm text-gray-600">Editing lineup: <span className="font-medium">{currentLineup.name}</span></div>
          )}
        </div>

        <div className="rounded border bg-white p-4">
          <h3 className="font-medium mb-2">Bench</h3>
          <div className="flex flex-wrap gap-2">
            {players
              .filter((p) => !Object.values(assignmentsMap).some((ap) => ap?.id === p.id))
              .map((p) => (
                <button key={p.id} className="px-2 py-1 rounded bg-gray-100 text-sm" onClick={() => {
                  const firstEmpty = currentLineup?.assignments.find((a) => !a.playerId)?.slotId;
                  if (firstEmpty) assign(firstEmpty, p.id);
                }}>
                  {p.number ? `#${p.number} ` : ''}{p.name}
                </button>
              ))}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="rounded border bg-white p-4 space-y-3">
          <Pitch formation={formation} assignments={assignmentsMap} />
          <div className="text-right">
            <ExportImageButton targetId="pitch-export" filename={`${currentLineup?.name ?? 'lineup'}.png`} />
          </div>
        </div>

        {currentLineup && (
          <div className="rounded border bg-white p-4">
            <h3 className="font-medium mb-2">Assignments</h3>
            <div className="grid grid-cols-2 gap-2">
              {formation.slots.map((s) => {
                const player = assignmentsMap[s.id];
                return (
                  <div key={s.id} className="flex items-center justify-between rounded border p-2">
                    <div className="text-sm">
                      <div className="font-medium">{s.label}</div>
                      {player ? (
                        <div className="text-gray-600">{player.number ? `#${player.number} ` : ''}{player.name}</div>
                      ) : (
                        <div className="text-gray-400">Unassigned</div>
                      )}
                    </div>
                    <select
                      className="input w-40"
                      value={player?.id ?? ''}
                      onChange={(e) => assign(s.id, e.target.value || undefined)}
                    >
                      <option value="">— None —</option>
                      {players.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.number ? `#${p.number} ` : ''}{p.name}
                        </option>
                      ))}
                    </select>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
