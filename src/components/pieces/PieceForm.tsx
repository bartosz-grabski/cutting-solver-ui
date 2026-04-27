import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAppStore } from '../../store/useAppStore';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { PolygonVertexEditor } from './PolygonVertexEditor';
import { OvalEditor } from './OvalEditor';
import type { Shape } from '../../api/types';

const schema = z.object({
  id: z.string().min(1, 'ID required'),
  quantity: z.coerce.number().int().positive().optional(),
  priority: z.coerce.number().int().min(0).optional(),
  can_mirror: z.boolean().optional(),
});

type FormData = z.infer<typeof schema>;

const SHAPE_OPTIONS = [
  { value: 'polygon', label: 'Polygon' },
  { value: 'oval', label: 'Oval / Ellipse' },
];

export function PieceForm() {
  const addPiece = useAppStore((s) => s.addPiece);
  const [shapeType, setShapeType] = useState<'polygon' | 'oval'>('polygon');
  const [vertices, setVertices] = useState<[number, number][]>([]);
  const [ovalVals, setOvalVals] = useState({ radius_x: 50, radius_y: 50 });
  const [shapeError, setShapeError] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(schema) as any,
  });

  const onSubmit: SubmitHandler<FormData> = (data) => {
    let shape: Shape;
    if (shapeType === 'polygon') {
      if (vertices.length < 3) {
        setShapeError('Add at least 3 vertices');
        return;
      }
      shape = { type: 'polygon', vertices };
    } else {
      if (!ovalVals.radius_x || !ovalVals.radius_y) {
        setShapeError('Both radii required');
        return;
      }
      shape = { type: 'oval', ...ovalVals };
    }
    setShapeError('');

    addPiece({
      id: data.id,
      shape,
      quantity: data.quantity,
      priority: data.priority,
      can_mirror: data.can_mirror,
    });
    reset();
    setVertices([]);
    setOvalVals({ radius_x: 50, radius_y: 50 });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
      <div className="grid grid-cols-2 gap-2">
        <Input label="ID" {...register('id')} error={errors.id?.message} placeholder="piece-1" />
        <Select
          label="Shape"
          value={shapeType}
          onChange={(e) => setShapeType(e.target.value as 'polygon' | 'oval')}
          options={SHAPE_OPTIONS}
        />
      </div>

      <div className="border border-gray-200 rounded p-2 bg-gray-50">
        {shapeType === 'polygon' ? (
          <PolygonVertexEditor vertices={vertices} onChange={setVertices} />
        ) : (
          <OvalEditor value={ovalVals} onChange={setOvalVals} />
        )}
        {shapeError && <p className="text-xs text-red-500 mt-1">{shapeError}</p>}
      </div>

      <div className="grid grid-cols-3 gap-2">
        <Input label="Qty" type="number" min="1" {...register('quantity')} placeholder="1" />
        <Input label="Priority" type="number" min="0" {...register('priority')} placeholder="0" />
        <div className="flex flex-col gap-1 justify-end">
          <label className="flex items-center gap-1.5 text-xs font-medium text-gray-600 cursor-pointer">
            <input type="checkbox" {...register('can_mirror')} className="rounded" />
            Can mirror
          </label>
        </div>
      </div>

      <Button type="submit" variant="primary" size="sm" className="self-end">
        + Add Piece
      </Button>
    </form>
  );
}
