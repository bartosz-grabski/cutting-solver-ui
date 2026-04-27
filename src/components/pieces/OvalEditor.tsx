import { Input } from '../ui/Input';

interface OvalValues {
  radius_x: number;
  radius_y: number;
  start_angle?: number;
  end_angle?: number;
}

interface OvalEditorProps {
  value: OvalValues;
  onChange: (v: OvalValues) => void;
}

export function OvalEditor({ value, onChange }: OvalEditorProps) {
  const update = (key: keyof OvalValues, raw: string) => {
    const n = parseFloat(raw);
    onChange({ ...value, [key]: isNaN(n) ? undefined : n });
  };

  return (
    <div className="grid grid-cols-2 gap-2">
      <Input
        label="Radius X"
        type="number"
        step="any"
        value={value.radius_x || ''}
        onChange={(e) => update('radius_x', e.target.value)}
        placeholder="50"
      />
      <Input
        label="Radius Y"
        type="number"
        step="any"
        value={value.radius_y || ''}
        onChange={(e) => update('radius_y', e.target.value)}
        placeholder="30"
      />
      <Input
        label="Start angle °"
        type="number"
        step="any"
        value={value.start_angle ?? ''}
        onChange={(e) => update('start_angle', e.target.value)}
        placeholder="0"
      />
      <Input
        label="End angle °"
        type="number"
        step="any"
        value={value.end_angle ?? ''}
        onChange={(e) => update('end_angle', e.target.value)}
        placeholder="360"
      />
    </div>
  );
}
