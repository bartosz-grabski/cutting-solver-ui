import { useState } from 'react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface PolygonVertexEditorProps {
  vertices: [number, number][];
  onChange: (verts: [number, number][]) => void;
}

export function PolygonVertexEditor({ vertices, onChange }: PolygonVertexEditorProps) {
  const [x, setX] = useState('');
  const [y, setY] = useState('');

  const addVertex = () => {
    const px = parseFloat(x);
    const py = parseFloat(y);
    if (isNaN(px) || isNaN(py)) return;
    onChange([...vertices, [px, py]]);
    setX('');
    setY('');
  };

  const removeVertex = (idx: number) => {
    onChange(vertices.filter((_, i) => i !== idx));
  };

  const updateVertex = (idx: number, axis: 0 | 1, val: string) => {
    const n = parseFloat(val);
    if (isNaN(n)) return;
    const next = vertices.map((v, i) =>
      i === idx ? ([axis === 0 ? n : v[0], axis === 1 ? n : v[1]] as [number, number]) : v
    );
    onChange(next);
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="max-h-36 overflow-y-auto flex flex-col gap-1">
        {vertices.length === 0 && (
          <p className="text-xs text-gray-400 text-center py-1">No vertices yet</p>
        )}
        {vertices.map(([vx, vy], idx) => (
          <div key={idx} className="flex items-center gap-1">
            <span className="text-xs text-gray-400 w-5 text-right">{idx + 1}.</span>
            <input
              type="number"
              step="any"
              value={vx}
              onChange={(e) => updateVertex(idx, 0, e.target.value)}
              className="w-20 border border-gray-300 rounded px-1 py-0.5 text-xs"
            />
            <input
              type="number"
              step="any"
              value={vy}
              onChange={(e) => updateVertex(idx, 1, e.target.value)}
              className="w-20 border border-gray-300 rounded px-1 py-0.5 text-xs"
            />
            <Button variant="danger" size="sm" onClick={() => removeVertex(idx)}>
              ✕
            </Button>
          </div>
        ))}
      </div>
      <div className="flex items-end gap-1">
        <Input
          label="X"
          type="number"
          step="any"
          value={x}
          onChange={(e) => setX(e.target.value)}
          className="w-20"
        />
        <Input
          label="Y"
          type="number"
          step="any"
          value={y}
          onChange={(e) => setY(e.target.value)}
          className="w-20"
        />
        <Button variant="secondary" size="sm" onClick={addVertex}>
          + Vertex
        </Button>
      </div>
    </div>
  );
}
