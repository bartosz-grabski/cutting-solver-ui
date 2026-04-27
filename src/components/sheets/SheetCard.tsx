import type { StockSheet } from '../../api/types';
import { useAppStore } from '../../store/useAppStore';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

interface SheetCardProps {
  sheet: StockSheet;
}

export function SheetCard({ sheet }: SheetCardProps) {
  const removeSheet = useAppStore((s) => s.removeSheet);

  return (
    <div className="flex items-center justify-between px-3 py-2 bg-gray-50 border border-gray-200 rounded">
      <div className="flex items-center gap-2 min-w-0">
        <span className="text-sm font-medium text-gray-800 truncate">{sheet.id}</span>
        <span className="text-xs text-gray-500">
          {sheet.width} × {sheet.height}
        </span>
        {sheet.material && <Badge variant="info">{sheet.material}</Badge>}
        {sheet.quantity && sheet.quantity > 1 && (
          <Badge variant="default">×{sheet.quantity}</Badge>
        )}
      </div>
      <Button variant="danger" size="sm" onClick={() => removeSheet(sheet.id)}>
        ✕
      </Button>
    </div>
  );
}
