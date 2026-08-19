import { TextStyle } from 'react-native';
import { f } from './metrics';
import { colors } from './colors';

/**
 * The mockups are set in Poppins (single-storey `a`/`g`, circular `o`).
 * The TTFs live in src/assets/fonts and are linked into both native projects,
 * so these PostScript names resolve on iOS and Android alike.
 */
export const fonts = {
  regular: 'Poppins-Regular',
  medium: 'Poppins-Medium',
  semiBold: 'Poppins-SemiBold',
  bold: 'Poppins-Bold',
} as const;

const base: TextStyle = {
  fontFamily: fonts.regular,
  color: colors.textPrimary,
  includeFontPadding: false,
};

export const type = {
  /** "Choose Movie", "Choose Seats", "Mobile Ticket" */
  screenTitle: {
    ...base,
    fontFamily: fonts.bold,
    fontSize: f(34),
    lineHeight: f(44),
  } as TextStyle,

  /** "Now Playing", "Coming Soon", "Top movies" */
  section: {
    ...base,
    fontFamily: fonts.bold,
    fontSize: f(31),
    lineHeight: f(42),
  } as TextStyle,

  /** Movie name on the detail hero + ticket face */
  movieTitle: {
    ...base,
    fontFamily: fonts.bold,
    fontSize: f(38),
    lineHeight: f(48),
  } as TextStyle,

  movieSubtitle: {
    ...base,
    fontFamily: fonts.regular,
    fontSize: f(27),
    lineHeight: f(36),
    color: colors.textSecondary,
  } as TextStyle,

  /** Ticket screen intro copy: 28 design px on a 40 px rhythm. */
  blurb: {
    ...base,
    fontFamily: fonts.regular,
    fontSize: f(28),
    lineHeight: f(40),
  } as TextStyle,

  body: {
    ...base,
    fontFamily: fonts.regular,
    fontSize: f(23),
    lineHeight: f(35),
    color: colors.textSecondary,
  } as TextStyle,

  bodyStrong: {
    ...base,
    fontFamily: fonts.semiBold,
    fontSize: f(23),
    lineHeight: f(35),
  } as TextStyle,

  /** "Select date and time" */
  sectionSmall: {
    ...base,
    fontFamily: fonts.bold,
    fontSize: f(28),
    lineHeight: f(38),
  } as TextStyle,

  chipDay: {
    ...base,
    fontFamily: fonts.regular,
    fontSize: f(24),
    lineHeight: f(32),
  } as TextStyle,

  chipDate: {
    ...base,
    fontFamily: fonts.bold,
    fontSize: f(26),
    lineHeight: f(34),
  } as TextStyle,

  chipTime: {
    ...base,
    fontFamily: fonts.regular,
    fontSize: f(24),
    lineHeight: f(32),
  } as TextStyle,

  button: {
    ...base,
    fontFamily: fonts.semiBold,
    fontSize: f(29),
    lineHeight: f(38),
  } as TextStyle,

  legend: {
    ...base,
    fontFamily: fonts.regular,
    fontSize: f(24),
    lineHeight: f(32),
    color: colors.textSecondary,
  } as TextStyle,

  panelRow: {
    ...base,
    fontFamily: fonts.regular,
    fontSize: f(26),
    lineHeight: f(34),
  } as TextStyle,

  searchPlaceholder: {
    ...base,
    fontFamily: fonts.regular,
    fontSize: f(27),
    color: colors.placeholder,
  } as TextStyle,

  ticketLabel: {
    ...base,
    fontFamily: fonts.semiBold,
    fontSize: f(24),
    color: colors.ticketLabel,
  } as TextStyle,

  ticketValue: {
    ...base,
    fontFamily: fonts.regular,
    fontSize: f(24),
    color: colors.ticketValue,
  } as TextStyle,
};
