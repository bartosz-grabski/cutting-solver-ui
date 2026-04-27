import type { CutPiece } from '../../api/types';
import { useAppStore } from '../../store/useAppStore';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { pieceColor } from '../../utils/colors';

interface PieceCardProps {
  piece: CutPiece;
  index: number;
}

export function PieceCard({ piece, index }: PieceCardProps) {
  const removePiece = useAppStore((s) => s.removePiece);
  const dot = pieceColor(index, 1);

  const shapeLabel =
    piece.shape.type === 'polygon'
      ? `Polygon (${piece.shape.vertices.length} pts)`
      : `Oval ${piece.shape.radius_x}×${piece.shape.radius_y}`;

  return (
    <div className="flex items-center justify-between px-3 py-2 bg-gray-50 border border-gray-200 rounded">
      <div className="flex items-center gap-2 min-w-0">
        <span
          className="w-3 h-3 rounded-full flex-shrink-0"
          style={{ backgroundColor: dot }}
        />
        <span className="text-sm font-medium text-gray-800 truncate">{piece.id}</span>
        <span className="text-xs text-gray-500">{shapeLabel}</span>
        {piece.quantity && piece.quantity > 1 && (
          <Badge variant="default">×{piece.quantity}</Badge>
        )}
        {piece.can_mirror && <Badge variant="info">mirror</Badge>}
      </div>
      <Button variant="danger" size="sm" onClick={() => removePiece(piece.id)}>
        ✕
      </Button>
    </div>
  );
}
