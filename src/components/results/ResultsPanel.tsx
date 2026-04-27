import { useAppStore } from '../../store/useAppStore';
import { MetricsPanel } from './MetricsPanel';
import { SheetTabs } from './SheetTabs';
import { CanvasRenderer } from './CanvasRenderer';
import { Button } from '../ui/Button';

export function ResultsPanel() {
  const result = useAppStore((s) => s.result);
  const sheets = useAppStore((s) => s.sheets);
  const pieces = useAppStore((s) => s.pieces);
  const activeSheetIdx = useAppStore((s) => s.activeSheetIdx);
  const setResult = useAppStore((s) => s.setResult);

  if (!result) return null;

  const sheetCount = result.metrics.sheets_used;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <MetricsPanel result={result} />
        <Button variant="ghost" size="sm" onClick={() => setResult(null)}>
          ✕ Clear
        </Button>
      </div>

      <div className="flex flex-col gap-2">
        <SheetTabs sheetCount={sheetCount} />
        <div className="overflow-x-auto">
          <CanvasRenderer
            result={result}
            sheetIdx={activeSheetIdx}
            sheets={sheets}
            pieces={pieces}
          />
        </div>
      </div>
    </div>
  );
}
