import type { Shape } from '../api/types';

export function ovalToPolygon(
  rx: number,
  ry: number,
  startDeg = 0,
  endDeg = 360,
  resolution = 64
): [number, number][] {
  const pts: [number, number][] = [];
  const start = (startDeg * Math.PI) / 180;
  const end = (endDeg * Math.PI) / 180;
  const step = (end - start) / resolution;
  for (let i = 0; i < resolution; i++) {
    const a = start + i * step;
    pts.push([rx * Math.cos(a), ry * Math.sin(a)]);
  }
  return pts;
}

export function toCanvas(
  x: number,
  y: number,
  sheetHeight: number,
  scale: number,
  offsetX = 0,
  offsetY = 0
): [number, number] {
  return [offsetX + x * scale, offsetY + (sheetHeight - y) * scale];
}

export function polygonCentroid(verts: [number, number][]): [number, number] {
  const n = verts.length;
  let cx = 0,
    cy = 0;
  for (const [x, y] of verts) {
    cx += x;
    cy += y;
  }
  return [cx / n, cy / n];
}

export function getShapeVertices(shape: Shape): [number, number][] {
  if (shape.type === 'polygon') return shape.vertices;
  return ovalToPolygon(shape.radius_x, shape.radius_y, shape.start_angle, shape.end_angle);
}

export function rotatePoly(
  verts: [number, number][],
  angleDeg: number,
  cx: number,
  cy: number
): [number, number][] {
  const rad = (angleDeg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  return verts.map(([x, y]) => {
    const dx = x - cx;
    const dy = y - cy;
    return [cx + dx * cos - dy * sin, cy + dx * sin + dy * cos];
  });
}
