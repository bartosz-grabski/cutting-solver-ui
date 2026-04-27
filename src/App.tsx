import { useState } from 'react';
import { SheetForm } from './components/sheets/SheetForm';
import { SheetList } from './components/sheets/SheetList';
import { PieceForm } from './components/pieces/PieceForm';
import { PieceList } from './components/pieces/PieceList';
import { SolverParams } from './components/solver/SolverParams';
import { SolveButton } from './components/solver/SolveButton';
import { ResultsPanel } from './components/results/ResultsPanel';
import { useAppStore } from './store/useAppStore';

type SidebarTab = 'sheets' | 'pieces';

export default function App() {
  const [tab, setTab] = useState<SidebarTab>('sheets');
  const result = useAppStore((s) => s.result);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100">
      {/* Left sidebar */}
      <aside className="w-80 flex-shrink-0 flex flex-col bg-white border-r border-gray-200 shadow-sm">
        <div className="px-4 py-3 border-b border-gray-200 bg-indigo-600">
          <h1 className="text-white font-bold text-base tracking-tight">Cutting Solver</h1>
        </div>

        {/* Tab switcher */}
        <div className="flex border-b border-gray-200">
          {(['sheets', 'pieces'] as SidebarTab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-2 text-sm font-medium capitalize transition-colors ${
                tab === t
                  ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="flex-1 overflow-y-auto">
          {tab === 'sheets' ? (
            <div className="p-4 flex flex-col gap-4">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                  Add Sheet
                </p>
                <SheetForm />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                  Sheet List
                </p>
                <SheetList />
              </div>
            </div>
          ) : (
            <div className="p-4 flex flex-col gap-4">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                  Add Piece
                </p>
                <PieceForm />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                  Piece List
                </p>
                <PieceList />
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Solver params bar */}
        <div className="bg-white border-b border-gray-200 px-6 py-3">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            Solver Parameters
          </p>
          <SolverParams />
        </div>

        {/* Solve button row */}
        <div className="bg-white border-b border-gray-200 px-6 py-3">
          <SolveButton />
        </div>

        {/* Results / canvas area */}
        <div className="flex-1 overflow-auto p-6">
          {result ? (
            <ResultsPanel />
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center text-gray-400">
                <div className="text-5xl mb-4">◻</div>
                <p className="text-sm">Configure sheets and pieces, then click Solve.</p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
