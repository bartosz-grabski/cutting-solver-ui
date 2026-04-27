import type { SolveMetrics, SolveResult } from '../../api/types';
import { Badge } from '../ui/Badge';

interface MetricsPanelProps {
  result: SolveResult;
}

function Metric({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex flex-col items-center bg-gray-50 border border-gray-200 rounded px-4 py-2">
      <span className="text-lg font-semibold text-gray-800">{value}</span>
      <span className="text-xs text-gray-500">{label}</span>
    </div>
  );
}

const statusVariant = (s: SolveResult['status']) =>
  s === 'ok' ? 'success' : s === 'partial' ? 'warning' : 'danger';

export function MetricsPanel({ result }: MetricsPanelProps) {
  const m: SolveMetrics = result.metrics;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Badge variant={statusVariant(result.status)}>
          {result.status.toUpperCase()}
        </Badge>
        <span className="text-xs text-gray-500">solved in {m.solve_time_ms} ms</span>
      </div>

      <div className="grid grid-cols-5 gap-2">
        <Metric label="Sheets used" value={m.sheets_used} />
        <Metric label="Placed" value={m.placed_pieces} />
        <Metric label="Unplaced" value={m.unplaced_pieces} />
        <Metric label="Total pieces" value={m.total_pieces} />
        <Metric label="Utilization" value={`${m.utilization_pct.toFixed(1)}%`} />
      </div>

      {result.warnings && result.warnings.length > 0 && (
        <div className="flex flex-col gap-1">
          {result.warnings.map((w, i) => (
            <p key={i} className="text-xs text-yellow-700 bg-yellow-50 border border-yellow-200 rounded px-2 py-1">
              ⚠ {w}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
