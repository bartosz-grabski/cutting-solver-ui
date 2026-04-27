export type ShapeType = 'polygon' | 'oval';

export interface PolygonShape {
  type: 'polygon';
  vertices: [number, number][];
}

export interface OvalShape {
  type: 'oval';
  radius_x: number;
  radius_y: number;
  start_angle?: number;
  end_angle?: number;
}

export type Shape = PolygonShape | OvalShape;

export interface StockSheet {
  id: string;
  width: number;
  height: number;
  quantity?: number;
  material?: string;
}

export interface CuttingProfile {
  sheet: StockSheet;
  excluded_regions?: Region[];
}

export interface Region {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface CutPiece {
  id: string;
  shape: Shape;
  quantity?: number;
  priority?: number;
  allowed_rotations?: number[];
  can_mirror?: boolean;
}

export interface SolverParams {
  objective?: 'minimize_sheets' | 'maximize_utilization' | 'minimize_remnant';
  kerf_width?: number;
  timeout_secs?: number;
  allow_mirroring?: boolean;
  rotation_steps?: number;
  max_sheets?: number;
}

export interface Placement {
  piece_id: string;
  sheet_idx: number;
  x: number;
  y: number;
  rotation: number;
  mirrored?: boolean;
}

export interface LargestRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Remnant {
  sheet_idx: number;
  area: number;
  polygon?: [number, number][];
  largest_rect?: LargestRect;
}

export interface SolveMetrics {
  solve_time_ms: number;
  sheets_used: number;
  total_pieces: number;
  placed_pieces: number;
  unplaced_pieces: number;
  utilization_pct: number;
}

export interface SolveRequest {
  profiles: CuttingProfile[];
  pieces: CutPiece[];
  params?: SolverParams;
  fixed_placements?: Placement[];
}

export interface SolveResult {
  status: 'ok' | 'partial' | 'infeasible';
  placements: Placement[];
  remnants: Remnant[];
  metrics: SolveMetrics;
  warnings?: string[];
}

export type JobStatus = 'pending' | 'running' | 'done' | 'failed' | 'cancelled';

export interface Job {
  id: string;
  status: JobStatus;
  created_at: string;
  started_at?: string;
  completed_at?: string;
  result?: SolveResult;
  error?: string;
}
