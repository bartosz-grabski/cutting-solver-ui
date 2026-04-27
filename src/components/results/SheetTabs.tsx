import { useAppStore } from '../../store/useAppStore';

interface SheetTabsProps {
  sheetCount: number;
}

export function SheetTabs({ sheetCount }: SheetTabsProps) {
  const activeSheetIdx = useAppStore((s) => s.activeSheetIdx);
  const setActiveSheetIdx = useAppStore((s) => s.setActiveSheetIdx);

  if (sheetCount <= 1) return null;

  return (
    <div className="flex gap-1 border-b border-gray-200 pb-0">
      {Array.from({ length: sheetCount }, (_, i) => (
        <button
          key={i}
          onClick={() => setActiveSheetIdx(i)}
          className={`px-3 py-1.5 text-sm rounded-t border transition-colors ${
            activeSheetIdx === i
              ? 'bg-white border-gray-200 border-b-white text-indigo-600 font-medium -mb-px'
              : 'bg-gray-50 border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Sheet {i + 1}
        </button>
      ))}
    </div>
  );
}
