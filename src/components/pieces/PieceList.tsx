import { useAppStore } from '../../store/useAppStore';
import { PieceCard } from './PieceCard';

export function PieceList() {
  const pieces = useAppStore((s) => s.pieces);

  if (pieces.length === 0) {
    return <p className="text-xs text-gray-400 text-center py-2">No pieces added yet.</p>;
  }

  return (
    <div className="flex flex-col gap-1.5">
      {pieces.map((piece, idx) => (
        <PieceCard key={piece.id} piece={piece} index={idx} />
      ))}
    </div>
  );
}
