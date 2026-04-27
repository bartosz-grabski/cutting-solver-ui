import { useAppStore } from '../../store/useAppStore';
import { SheetCard } from './SheetCard';

export function SheetList() {
  const sheets = useAppStore((s) => s.sheets);

  if (sheets.length === 0) {
    return <p className="text-xs text-gray-400 text-center py-2">No sheets added yet.</p>;
  }

  return (
    <div className="flex flex-col gap-1.5">
      {sheets.map((sheet) => (
        <SheetCard key={sheet.id} sheet={sheet} />
      ))}
    </div>
  );
}
