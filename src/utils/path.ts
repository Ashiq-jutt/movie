export type Corners = number | [number, number, number, number];

/**
 * Rounded-rectangle path with independent corner radii, in [tl, tr, br, bl]
 * order. Used for gradient strokes, seat glyphs and the ticket silhouette,
 * where <Rect rx> is not expressive enough.
 */
export function roundedRect(
  x: number,
  y: number,
  w: number,
  h: number,
  corners: Corners = 0,
): string {
  const [tl0, tr0, br0, bl0] =
    typeof corners === 'number'
      ? [corners, corners, corners, corners]
      : corners;

  const cap = Math.min(w, h) / 2;
  const tl = Math.max(0, Math.min(tl0, cap));
  const tr = Math.max(0, Math.min(tr0, cap));
  const br = Math.max(0, Math.min(br0, cap));
  const bl = Math.max(0, Math.min(bl0, cap));

  return [
    `M${x + tl},${y}`,
    `H${x + w - tr}`,
    tr ? `A${tr},${tr} 0 0 1 ${x + w},${y + tr}` : '',
    `V${y + h - br}`,
    br ? `A${br},${br} 0 0 1 ${x + w - br},${y + h}` : '',
    `H${x + bl}`,
    bl ? `A${bl},${bl} 0 0 1 ${x},${y + h - bl}` : '',
    `V${y + tl}`,
    tl ? `A${tl},${tl} 0 0 1 ${x + tl},${y}` : '',
    'Z',
  ]
    .filter(Boolean)
    .join(' ');
}
