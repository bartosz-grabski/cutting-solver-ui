const PALETTE = [
  '#4f46e5', '#0891b2', '#059669', '#d97706', '#dc2626',
  '#7c3aed', '#0284c7', '#16a34a', '#ca8a04', '#9333ea',
  '#0e7490', '#b45309',
];

export const pieceColor = (idx: number, alpha = 0.7): string => {
  const hex = PALETTE[idx % PALETTE.length];
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
};

export const pieceStroke = (idx: number): string => PALETTE[idx % PALETTE.length];
