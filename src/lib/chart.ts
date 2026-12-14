export type Point = { x: number; y: number };

/**
 * Builds a smooth cubic-bezier path through the given points
 * (Catmull–Rom style tangents, so the curve stays inside the data range).
 */
export function smoothPath(points: Point[]): string {
  if (points.length === 0) return '';
  const round = (n: number) => Math.round(n * 100) / 100;
  if (points.length === 1) {
    return `M ${round(points[0].x)} ${round(points[0].y)}`;
  }

  let d = `M ${round(points[0].x)} ${round(points[0].y)}`;

  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;

    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${round(c1x)} ${round(c1y)}, ${round(c2x)} ${round(c2y)}, ${round(p2.x)} ${round(p2.y)}`;
  }

  return d;
}

/** Maps values onto an svg viewBox with padding. */
export function toPoints(
  values: number[],
  {
    width,
    height,
    min,
    max,
    padX = 0,
    padY = 0,
  }: { width: number; height: number; min: number; max: number; padX?: number; padY?: number },
): Point[] {
  const span = max - min || 1;
  const innerWidth = width - padX * 2;
  const innerHeight = height - padY * 2;
  const step = values.length > 1 ? innerWidth / (values.length - 1) : 0;

  return values.map((value, index) => ({
    x: padX + index * step,
    y: padY + innerHeight - ((value - min) / span) * innerHeight,
  }));
}
