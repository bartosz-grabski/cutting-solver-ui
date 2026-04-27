import { useRef, useEffect } from 'react';
import type { SolveResult, StockSheet, CutPiece } from '../../api/types';
import { getShapeVertices, polygonCentroid } from '../../utils/geometry';
import { pieceColor, pieceStroke } from '../../utils/colors';

interface CanvasRendererProps {
  result: SolveResult;
  sheetIdx: number;
  sheets: StockSheet[];
  pieces: CutPiece[];
}

const MAX_W = 800;
const MAX_H = 600;

function applyPlacementToVerts(
  verts: [number, number][],
  px: number,
  py: number,
  rotation: number,
  mirrored: boolean
): [number, number][] {
  const [cx, cy] = polygonCentroid(verts);
  let pts = verts.map(([x, y]) => [x - cx, y - cy] as [number, number]);

  if (mirrored) pts = pts.map(([x, y]) => [-x, y]);

  const rad = (rotation * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  pts = pts.map(([x, y]) => [x * cos - y * sin, x * sin + y * cos]);

  return pts.map(([x, y]) => [px + cx + x, py + cy + y]);
}

export function CanvasRenderer({ result, sheetIdx, sheets, pieces }: CanvasRendererProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const profile = sheets[sheetIdx];
  const sheetW = profile?.width ?? 1000;
  const sheetH = profile?.height ?? 1000;

  const scale = Math.min(MAX_W / sheetW, MAX_H / sheetH, 1);
  const canvasW = Math.round(sheetW * scale);
  const canvasH = Math.round(sheetH * scale);

  const pieceIndexMap = new Map(pieces.map((p, i) => [p.id, i]));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf: number;
    const render = () => {
      ctx.clearRect(0, 0, canvasW, canvasH);

      // Sheet background
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvasW, canvasH);
      ctx.strokeStyle = '#6b7280';
      ctx.lineWidth = 1;
      ctx.strokeRect(0, 0, canvasW, canvasH);

      // Placements on this sheet
      const placements = result.placements.filter((p) => p.sheet_idx === sheetIdx);
      for (const placement of placements) {
        const piece = pieces.find((p) => p.id === placement.piece_id);
        if (!piece) continue;
        const pIdx = pieceIndexMap.get(piece.id) ?? 0;

        const rawVerts = getShapeVertices(piece.shape);
        const placed = applyPlacementToVerts(
          rawVerts,
          placement.x,
          placement.y,
          placement.rotation,
          placement.mirrored ?? false
        );

        // Transform to canvas coords (flip Y)
        const canvasVerts = placed.map(
          ([x, y]) => [x * scale, (sheetH - y) * scale] as [number, number]
        );

        if (canvasVerts.length < 2) continue;

        ctx.beginPath();
        ctx.moveTo(canvasVerts[0][0], canvasVerts[0][1]);
        for (let i = 1; i < canvasVerts.length; i++) {
          ctx.lineTo(canvasVerts[i][0], canvasVerts[i][1]);
        }
        ctx.closePath();
        ctx.fillStyle = pieceColor(pIdx, 0.65);
        ctx.fill();
        ctx.strokeStyle = pieceStroke(pIdx);
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Label at centroid
        const [cx, cy] = polygonCentroid(canvasVerts);
        ctx.fillStyle = '#1f2937';
        ctx.font = `${Math.max(9, Math.min(12, scale * 20))}px system-ui`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(piece.id, cx, cy);
      }

      // Remnants on this sheet
      const remnants = result.remnants.filter((r) => r.sheet_idx === sheetIdx);
      for (const rem of remnants) {
        if (!rem.polygon || rem.polygon.length < 3) continue;
        const canvasVerts = rem.polygon.map(
          ([x, y]) => [x * scale, (sheetH - y) * scale] as [number, number]
        );
        ctx.beginPath();
        ctx.moveTo(canvasVerts[0][0], canvasVerts[0][1]);
        for (let i = 1; i < canvasVerts.length; i++) {
          ctx.lineTo(canvasVerts[i][0], canvasVerts[i][1]);
        }
        ctx.closePath();
        ctx.fillStyle = 'rgba(156,163,175,0.12)';
        ctx.fill();
        ctx.strokeStyle = '#9ca3af';
        ctx.setLineDash([4, 4]);
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.setLineDash([]);
      }
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [result, sheetIdx, sheets, pieces, scale, canvasW, canvasH, sheetH, pieceIndexMap]);

  return (
    <canvas
      ref={canvasRef}
      width={canvasW}
      height={canvasH}
      className="border border-gray-200 rounded shadow-sm bg-white"
      style={{ maxWidth: '100%' }}
    />
  );
}
