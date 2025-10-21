import { useState } from 'react';
import { useAppStore } from '../store';
import type { PlayerPosition } from '../types';

const ALL_POSITIONS: PlayerPosition[] = [
  'GK','LB','CB','RB','LWB','RWB','CDM','CM','CAM','LM','RM','LW','RW','ST'
];

export default function Roster() {
  const { players, addPlayer, deletePlayer } = useAppStore();
  const [name, setName] = useState('');
  const [number, setNumber] = useState<number | ''>('');
  const [positions, setPositions] = useState<PlayerPosition[]>([]);

  const add = () => {
    if (!name.trim()) return;
    addPlayer({ name: name.trim(), number: number === '' ? undefined : Number(number), preferredPositions: positions });
    setName('');
    setNumber('');
    setPositions([]);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-lg border bg-white p-4">
        <h2 className="font-medium mb-2">Add Player</h2>
        <div className="flex flex-wrap gap-2 items-end">
          <div>
            <label className="block text-sm text-gray-600">Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="input" placeholder="e.g., Alex" />
          </div>
          <div>
            <label className="block text-sm text-gray-600">Number</label>
            <input type="number" value={number} onChange={(e) => setNumber(e.target.value === '' ? '' : Number(e.target.value))} className="input w-24" placeholder="10" />
          </div>
          <div className="flex-1 min-w-[240px]">
            <label className="block text-sm text-gray-600">Preferred positions</label>
            <div className="flex flex-wrap gap-2">
              {ALL_POSITIONS.map((p) => (
                <label key={p} className={`px-2 py-1 rounded border cursor-pointer ${positions.includes(p) ? 'bg-blue-50 border-blue-400' : 'bg-white'}`}>
                  <input
                    type="checkbox"
                    className="mr-1"
                    checked={positions.includes(p)}
                    onChange={(e) => {
                      setPositions((prev) =>
                        e.target.checked ? [...prev, p] : prev.filter((x) => x !== p),
                      );
                    }}
                  />
                  {p}
                </label>
              ))}
            </div>
          </div>
          <button onClick={add} className="btn-primary">Add</button>
        </div>
      </div>

      <div className="rounded-lg border bg-white">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50">
              <th className="text-left p-2">#</th>
              <th className="text-left p-2">Name</th>
              <th className="text-left p-2">Positions</th>
              <th className="p-2" />
            </tr>
          </thead>
          <tbody>
            {players.map((p) => (
              <tr key={p.id} className="border-t">
                <td className="p-2 w-12">{p.number ?? ''}</td>
                <td className="p-2">{p.name}</td>
                <td className="p-2">{p.preferredPositions.join(', ')}</td>
                <td className="p-2 text-right">
                  <button className="text-red-600 hover:underline" onClick={() => deletePlayer(p.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
