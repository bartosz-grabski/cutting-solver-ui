import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type { StockSheet, CutPiece, SolverParams, SolveResult, JobStatus } from '../api/types';

interface AppStore {
  sheets: StockSheet[];
  addSheet: (s: StockSheet) => void;
  updateSheet: (id: string, patch: Partial<StockSheet>) => void;
  removeSheet: (id: string) => void;

  pieces: CutPiece[];
  addPiece: (p: CutPiece) => void;
  updatePiece: (id: string, patch: Partial<CutPiece>) => void;
  removePiece: (id: string) => void;

  params: SolverParams;
  setParams: (p: Partial<SolverParams>) => void;

  result: SolveResult | null;
  setResult: (r: SolveResult | null) => void;
  activeSheetIdx: number;
  setActiveSheetIdx: (i: number) => void;

  jobId: string | null;
  setJobId: (id: string | null) => void;
  jobStatus: JobStatus | null;
  setJobStatus: (s: JobStatus | null) => void;

  mode: 'sync' | 'async';
  setMode: (m: 'sync' | 'async') => void;
}

export const useAppStore = create<AppStore>()(
  devtools((set) => ({
    sheets: [],
    addSheet: (s) => set((st) => ({ sheets: [...st.sheets, s] })),
    updateSheet: (id, patch) =>
      set((st) => ({ sheets: st.sheets.map((s) => (s.id === id ? { ...s, ...patch } : s)) })),
    removeSheet: (id) => set((st) => ({ sheets: st.sheets.filter((s) => s.id !== id) })),

    pieces: [],
    addPiece: (p) => set((st) => ({ pieces: [...st.pieces, p] })),
    updatePiece: (id, patch) =>
      set((st) => ({ pieces: st.pieces.map((p) => (p.id === id ? { ...p, ...patch } : p)) })),
    removePiece: (id) => set((st) => ({ pieces: st.pieces.filter((p) => p.id !== id) })),

    params: { objective: 'minimize_sheets', kerf_width: 0 },
    setParams: (p) => set((st) => ({ params: { ...st.params, ...p } })),

    result: null,
    setResult: (r) => set({ result: r }),
    activeSheetIdx: 0,
    setActiveSheetIdx: (i) => set({ activeSheetIdx: i }),

    jobId: null,
    setJobId: (id) => set({ jobId: id }),
    jobStatus: null,
    setJobStatus: (s) => set({ jobStatus: s }),

    mode: 'sync',
    setMode: (m) => set({ mode: m }),
  }))
);
