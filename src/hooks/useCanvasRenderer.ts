import { type RefObject, useEffect } from 'react';
import type { SolveResult, StockSheet, CutPiece } from '../api/types';
import { getShapeVertices, polygonCentroid } from '../utils/geometry';
import { pieceColor, pieceStroke } from '../utils/colors';

interface UseCanvasRendererOptions {
  canvasRef: RefObject<HTMLCanvasElement | null>;
  result: SolveResult;
  sheetIdx: number;
  sheets: StockSheet[];
  pieces: CutPiece[];
  scale: number;
  canvasW: number;
  canvasH: number;
  sheetH: number;
}

export function useCanvasRenderer({
  canvasRef,
  result,
  sheetIdx,
  sheets: _sheets,
  pieces,
  scale,
  canvasW,
  canvasH,
  sheetH,
}: UseCanvasRendererOptions) {
  const pieceIndexMap = new Map(pieces.map((p, i) => [p.id, i]));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const raf = requestAnimationFrame(() => {
      ctx.clearRect(0, 0, canvasW, canvasH);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvasW, canvasH);

      const placements = result.placements.filter((p) => p.sheet_idx === sheetIdx);
      for (const placement of placements) {
        const piece = pieces.find((p) => p.id === placement.piece_id);
        if (!piece) continue;
        const pIdx = pieceIndexMap.get(piece.id) ?? 0;
        const verts = getShapeVertices(piece.shape).map(
          ([x, y]) => [(placement.x + x) * scale, (sheetH - (placement.y + y)) * scale] as [number, number]
        );
        if (verts.length < 2) continue;

        ctx.beginPath();
        ctx.moveTo(verts[0][0], verts[0][1]);
        for (let i = 1; i < verts.length; i++) ctx.lineTo(verts[i][0], verts[i][1]);
        ctx.closePath();
        ctx.fillStyle = pieceColor(pIdx, 0.65);
        ctx.fill();
        ctx.strokeStyle = pieceStroke(pIdx);
        ctx.lineWidth = 1.5;
        ctx.stroke();

        const [cx, cy] = polygonCentroid(verts);
        ctx.fillStyle = '#1f2937';
        ctx.font = '11px system-ui';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(piece.id, cx, cy);
      }
    });

    return () => cancelAnimationFrame(raf);
  }, [result, sheetIdx, pieces, scale, canvasW, canvasH, sheetH, pieceIndexMap, canvasRef]);
}
