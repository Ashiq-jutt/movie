export type SeatStatus = 'available' | 'reserved' | 'selected';

export type Seat = {
  id: string;
  row: number;
  col: number;
  /** Half-step stagger for the rows nearest the screen. */
  offset: number;
  /** Hall-wide sequential number, which is how the mockup labels seats. */
  number: number;
  section: 'VIP' | 'Premium' | 'Standard';
  reserved: boolean;
};

/**
 * Geometry lifted from design/2.png: a 9 column grid on a 61.6 design-px
 * pitch, with the two rows closest to the screen staggered by half a step and
 * split by a centre aisle.
 */
export const GRID_COLS = 9;
export const COL_PITCH = 61.6; // design px
export const ROW_TOPS = [380, 445, 526, 590, 655, 720]; // design px, first row at 380
export const GRID_LEFT = 31; // design px
export const SEAT_W = 47; // design px
export const SEAT_H = 35; // design px

type RowSpec = { offset: number; cols: number[]; reserved: number[] };

/** `reserved` holds the column indices drawn magenta in the mockup. */
const ROWS: RowSpec[] = [
  { offset: 0.5, cols: [0, 1, 2, 5, 6, 7], reserved: [0, 1, 5, 6] },
  { offset: 0, cols: [0, 1, 2, 3, 5, 6, 7, 8], reserved: [0, 1, 5, 6, 7, 8] },
  { offset: 0.5, cols: [0, 1, 2, 3, 4, 5, 6, 7], reserved: [0, 1, 2, 5, 6] },
  { offset: 0, cols: [0, 1, 2, 3, 4, 5, 6, 7, 8], reserved: [2, 3, 4, 5, 6] },
  {
    offset: 0,
    cols: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    reserved: [0, 1, 2, 6, 7, 8],
  },
  { offset: 0, cols: [0, 1, 2, 3, 4, 5, 6, 7, 8], reserved: [2, 3, 4, 7, 8] },
];

const sectionFor = (row: number): Seat['section'] =>
  row <= 1 ? 'VIP' : row <= 3 ? 'Premium' : 'Standard';

export const buildSeatMap = (): Seat[][] => {
  let running = 0;
  return ROWS.map((spec, row) =>
    spec.cols.map(col => {
      running += 1;
      return {
        id: `r${row}c${col}`,
        row,
        col,
        offset: spec.offset,
        number: running,
        section: sectionFor(row),
        reserved: spec.reserved.includes(col),
      };
    }),
  );
};

export const SEAT_MAP = buildSeatMap();

/** Row 2, seats 9 and 10 — the pre-selected pair shown in the mockup. */
export const DEFAULT_SELECTION = ['r1c2', 'r1c3'];

export const seatById = (id: string): Seat | undefined => {
  for (const row of SEAT_MAP) {
    const hit = row.find(s => s.id === id);
    if (hit) {
      return hit;
    }
  }
  return undefined;
};
