import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAppStore } from '../../store/useAppStore';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

const schema = z.object({
  id: z.string().min(1, 'ID required'),
  width: z.coerce.number().positive('Must be > 0'),
  height: z.coerce.number().positive('Must be > 0'),
  quantity: z.coerce.number().int().positive().optional(),
  material: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export function SheetForm() {
  const addSheet = useAppStore((s) => s.addSheet);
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
    addSheet({
      id: data.id,
      width: data.width,
      height: data.height,
      quantity: data.quantity,
      material: data.material || undefined,
    });
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
      <div className="grid grid-cols-2 gap-2">
        <Input label="ID" {...register('id')} error={errors.id?.message} placeholder="sheet-1" />
        <Input label="Material" {...register('material')} placeholder="optional" />
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Input label="Width" type="number" step="any" {...register('width')} error={errors.width?.message} placeholder="1000" />
        <Input label="Height" type="number" step="any" {...register('height')} error={errors.height?.message} placeholder="500" />
        <Input label="Qty" type="number" min="1" {...register('quantity')} placeholder="1" />
      </div>
      <Button type="submit" variant="primary" size="sm" className="self-end">
        + Add Sheet
      </Button>
    </form>
  );
}
