import { useAppStore } from '../../store/useAppStore';
import { Select } from '../ui/Select';
import { Input } from '../ui/Input';

const OBJECTIVE_OPTIONS = [
  { value: 'minimize_sheets', label: 'Minimize sheets' },
  { value: 'maximize_utilization', label: 'Maximize utilization' },
  { value: 'minimize_remnant', label: 'Minimize remnant' },
];

const MODE_OPTIONS = [
  { value: 'sync', label: 'Sync (wait for result)' },
  { value: 'async', label: 'Async (background job)' },
];

export function SolverParams() {
  const params = useAppStore((s) => s.params);
  const setParams = useAppStore((s) => s.setParams);
  const mode = useAppStore((s) => s.mode);
  const setMode = useAppStore((s) => s.setMode);

  return (
    <div className="flex flex-wrap gap-3 items-end">
      <Select
        label="Objective"
        value={params.objective ?? 'minimize_sheets'}
        onChange={(e) =>
          setParams({ objective: e.target.value as typeof params.objective })
        }
        options={OBJECTIVE_OPTIONS}
      />
      <div className="w-28">
        <Input
          label="Kerf (units)"
          type="number"
          step="any"
          min="0"
          value={params.kerf_width ?? 0}
          onChange={(e) => setParams({ kerf_width: parseFloat(e.target.value) || 0 })}
        />
      </div>
      <div className="w-28">
        <Input
          label="Timeout (s)"
          type="number"
          min="1"
          value={params.timeout_secs ?? ''}
          onChange={(e) =>
            setParams({ timeout_secs: e.target.value ? parseInt(e.target.value) : undefined })
          }
          placeholder="none"
        />
      </div>
      <div className="w-28">
        <Input
          label="Max sheets"
          type="number"
          min="1"
          value={params.max_sheets ?? ''}
          onChange={(e) =>
            setParams({ max_sheets: e.target.value ? parseInt(e.target.value) : undefined })
          }
          placeholder="none"
        />
      </div>
      <div className="w-28">
        <Input
          label="Rotation steps"
          type="number"
          min="1"
          value={params.rotation_steps ?? ''}
          onChange={(e) =>
            setParams({ rotation_steps: e.target.value ? parseInt(e.target.value) : undefined })
          }
          placeholder="default"
        />
      </div>
      <label className="flex items-center gap-1.5 text-xs font-medium text-gray-600 cursor-pointer self-end pb-2">
        <input
          type="checkbox"
          checked={params.allow_mirroring ?? false}
          onChange={(e) => setParams({ allow_mirroring: e.target.checked })}
          className="rounded"
        />
        Allow mirroring
      </label>
      <Select
        label="Mode"
        value={mode}
        onChange={(e) => setMode(e.target.value as 'sync' | 'async')}
        options={MODE_OPTIONS}
      />
    </div>
  );
}
