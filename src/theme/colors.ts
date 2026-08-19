/**
 * Every value here was sampled straight out of design/1.png and design/2.png
 * with a pixel reader, so the app renders the same colours the mockups do.
 */
export const colors = {
  // ── Surfaces ──────────────────────────────────────────────────────────────
  bg: '#120B29', // flat page background (detail + seats)
  bgHomeTop: '#2C1B6E',
  bgHomeUpper: '#2A1868',
  bgHomeMid: '#221252',
  bgHomeLower: '#1A1040',
  bgHomeBottom: '#180E39',

  bgTicketTop: '#241C5E',
  bgTicketMid: '#26195A',
  bgTicketBottom: '#2C1A54',

  /** Soft coloured glows layered over the base gradient. */
  glowBlue: 'rgba(80,150,155,0.58)',
  glowMagenta: 'rgba(150,52,110,0.48)',
  glowViolet: 'rgba(120,60,180,0.16)',

  // ── Brand / neon ──────────────────────────────────────────────────────────
  neonPink: '#EC60BC', // the cinema screen arc
  teal: '#69E2C9', // top of every gradient ring
  tealDim: '#4EA49C',
  tealBright: '#74F7D5',

  // ── Primary magenta → violet gradient (buttons, selected chips) ───────────
  gradStart: '#B4428A',
  gradMid: '#8A226B',
  gradEnd: '#3E176B',

  // ── Chips ─────────────────────────────────────────────────────────────────
  chipTop: '#2A1666',
  chipBottom: '#201E33',
  chipSelStart: '#A82869',
  chipSelEnd: '#37156C',

  // ── Seats ─────────────────────────────────────────────────────────────────
  seatAvailable: '#C4C4C4',
  seatReserved: '#A72869',
  seatSelected: '#74F7D5',
  seatTaken: '#4A3F63',

  // ── Seats bottom sheet ────────────────────────────────────────────────────
  panelTopLeft: '#3D1E7A',
  panelTopRight: '#282855',
  panelBottomLeft: '#5E2B8E',
  panelBottomMid: '#9E50AD',
  panelBottomRight: '#56739B',

  // ── Bottom tab bar ────────────────────────────────────────────────────────
  tabStart: '#61479A',
  tabMid: '#6B54AC',
  tabEnd: '#B36BBA',

  // ── Ticket stub ───────────────────────────────────────────────────────────
  stubTopLeft: '#AB93BD',
  stubTopRight: '#C2A1BF',
  stubBottomLeft: '#8064A1',
  stubBottomRight: '#B79ABD',
  ticketLabel: '#4B1974',
  ticketValue: '#150C2C',
  ticketDash: '#2B1F3A',

  // ── Type ──────────────────────────────────────────────────────────────────
  white: '#FFFFFF',
  textPrimary: '#FFFFFF',
  textSecondary: '#D7CFEA',
  textMuted: '#9C93BC',
  placeholder: '#9A93B8',

  // ── Utility ───────────────────────────────────────────────────────────────
  glassFill: 'rgba(255,255,255,0.16)',
  glassFillStrong: 'rgba(255,255,255,0.22)',
  searchFill: 'rgba(255,255,255,0.055)',
  shadow: '#000000',
  transparent: 'transparent',
} as const;

/** Same magenta→violet ramp used by the CTA, selected chips and ticket art. */
export const brandGradient = [colors.gradStart, colors.gradMid, colors.gradEnd];

/** Neon edge: bright teal at the top-left, dissolving toward the bottom-right. */
export const ringGradient = [
  { offset: '0%', color: colors.teal, opacity: 1 },
  { offset: '38%', color: colors.tealDim, opacity: 0.55 },
  { offset: '72%', color: '#8A7CC8', opacity: 0.12 },
  { offset: '100%', color: '#8A7CC8', opacity: 0 },
];
