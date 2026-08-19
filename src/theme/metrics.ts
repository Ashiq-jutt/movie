import { Dimensions, PixelRatio, Platform } from 'react-native';

/**
 * The Figma artboards in /design are 603 x 1304 px, which maps to a
 * 393 x 852 dp iPhone 14 Pro viewport. Every number taken off the mockups is
 * therefore expressed in "design px" and converted here, so the layout stays
 * proportional on other handsets instead of drifting.
 */
export const DESIGN_WIDTH = 603;
export const DESIGN_HEIGHT = 1304;
export const BASE_WIDTH = 393;

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export { SCREEN_WIDTH, SCREEN_HEIGHT };

const DP_PER_DESIGN_PX = BASE_WIDTH / DESIGN_WIDTH; // 0.65174

const clamp = (v: number, min: number, max: number) =>
  Math.min(Math.max(v, min), max);

/** Widen/narrow with the device, but never past the point where it looks broken. */
const WIDTH_SCALE = clamp(SCREEN_WIDTH / BASE_WIDTH, 0.86, 1.22);

/** Type scales more gently than boxes so small phones stay readable. */
const FONT_SCALE = clamp(1 + (WIDTH_SCALE - 1) * 0.55, 0.92, 1.12);

const round = (v: number) => PixelRatio.roundToNearestPixel(v);

/** design px -> dp */
export const d = (designPx: number) =>
  round(designPx * DP_PER_DESIGN_PX * WIDTH_SCALE);

/** design px -> dp, unrounded (for SVG geometry where sub-pixels matter) */
export const dRaw = (designPx: number) =>
  designPx * DP_PER_DESIGN_PX * WIDTH_SCALE;

/** design px -> font size in dp */
export const f = (designPx: number) =>
  round(designPx * DP_PER_DESIGN_PX * FONT_SCALE);

/** Percentage of screen height, handy for hero art. */
export const vh = (pct: number) => round((SCREEN_HEIGHT * pct) / 100);

export const isAndroid = Platform.OS === 'android';
export const isIOS = Platform.OS === 'ios';

export const layout = {
  /** 31 design px gutter used on every screen. */
  gutter: d(31),
  screenRadius: d(48),
};
