import React from 'react';
import Svg, { Circle, Path, Rect, G } from 'react-native-svg';
import { colors } from '../theme/colors';

export type IconProps = {
  size?: number;
  color?: string;
  /** Colour punched through the glyph (calendar dots, cart slot). */
  holeColor?: string;
  opacity?: number;
};

const Base: React.FC<IconProps & { children: React.ReactNode }> = ({
  size = 24,
  opacity = 1,
  children,
}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" opacity={opacity}>
    {children}
  </Svg>
);

/* ── Tab bar ──────────────────────────────────────────────────────────────── */

export const HomeIcon: React.FC<IconProps> = ({
  color = colors.white,
  ...p
}) => (
  <Base {...p}>
    <Path
      d="M10.96 2.62a1.66 1.66 0 0 1 2.08 0l7.7 6.2c.42.34.66.85.66 1.39v9.14c0 .96-.78 1.74-1.74 1.74h-4.72v-4.72a2.94 2.94 0 0 0-5.88 0v4.72H4.34A1.74 1.74 0 0 1 2.6 19.35v-9.14c0-.54.24-1.05.66-1.39l7.7-6.2Z"
      fill={color}
    />
  </Base>
);

export const PinIcon: React.FC<IconProps> = ({
  color = colors.white,
  ...p
}) => (
  <Base {...p}>
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 1.9a7.6 7.6 0 0 0-7.6 7.6c0 5.42 6.44 12.2 6.72 12.49a1.22 1.22 0 0 0 1.76 0c.28-.29 6.72-7.07 6.72-12.49A7.6 7.6 0 0 0 12 1.9Zm0 10.45a2.85 2.85 0 1 1 0-5.7 2.85 2.85 0 0 1 0 5.7Z"
      fill={color}
    />
  </Base>
);

/** Ticket stub: two halves with circular bites facing each other. */
export const TicketIcon: React.FC<IconProps> = ({
  color = colors.white,
  ...p
}) => (
  <Base {...p}>
    <Path
      d="M4.9 5.6h5.55v2.68a3.72 3.72 0 0 0 0 7.44v2.68H4.9A2.9 2.9 0 0 1 2 15.5v-7A2.9 2.9 0 0 1 4.9 5.6Z"
      fill={color}
    />
    <Path
      d="M19.1 5.6h-5.55v2.68a3.72 3.72 0 0 1 0 7.44v2.68h5.55A2.9 2.9 0 0 0 22 15.5v-7a2.9 2.9 0 0 0-2.9-2.9Z"
      fill={color}
    />
  </Base>
);

export const GridIcon: React.FC<IconProps> = ({
  color = colors.white,
  ...p
}) => (
  <Base {...p}>
    <Rect x={2.9} y={2.9} width={8} height={8} rx={2.4} fill={color} />
    <Rect x={13.1} y={2.9} width={8} height={8} rx={2.4} fill={color} />
    <Rect x={2.9} y={13.1} width={8} height={8} rx={2.4} fill={color} />
    <Rect x={13.1} y={13.1} width={8} height={8} rx={2.4} fill={color} />
  </Base>
);

export const PersonIcon: React.FC<IconProps> = ({
  color = colors.white,
  ...p
}) => (
  <Base {...p}>
    <Circle cx={12} cy={7.4} r={4.3} fill={color} />
    <Path
      d="M12 13.3c-4.2 0-7.6 2.3-7.6 5.1 0 1.5 1.4 2.7 3.2 2.7h8.8c1.8 0 3.2-1.2 3.2-2.7 0-2.8-3.4-5.1-7.6-5.1Z"
      fill={color}
    />
  </Base>
);

/* ── Search bar ───────────────────────────────────────────────────────────── */

export const SearchIcon: React.FC<IconProps> = ({
  color = colors.placeholder,
  ...p
}) => (
  <Base {...p}>
    <Circle
      cx={10.6}
      cy={10.6}
      r={6.7}
      stroke={color}
      strokeWidth={1.7}
      fill="none"
    />
    <Path
      d="M15.6 15.6 20.4 20.4"
      stroke={color}
      strokeWidth={1.7}
      strokeLinecap="round"
    />
  </Base>
);

export const MicIcon: React.FC<IconProps> = ({
  color = colors.placeholder,
  ...p
}) => (
  <Base {...p}>
    <Rect x={8.9} y={2} width={6.2} height={11.4} rx={3.1} fill={color} />
    <Path
      d="M5.2 11.3a6.8 6.8 0 0 0 13.6 0"
      stroke={color}
      strokeWidth={1.7}
      strokeLinecap="round"
      fill="none"
    />
    <Path
      d="M12 18.2V22"
      stroke={color}
      strokeWidth={1.7}
      strokeLinecap="round"
    />
  </Base>
);

/* ── Headers ──────────────────────────────────────────────────────────────── */

export const ArrowLeftIcon: React.FC<IconProps> = ({
  color = colors.white,
  ...p
}) => (
  <Base {...p}>
    <Path
      d="M20.2 12H4.4M10.9 5.5 4.4 12l6.5 6.5"
      stroke={color}
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </Base>
);

export const DotsIcon: React.FC<IconProps> = ({
  color = colors.white,
  ...p
}) => (
  <Base {...p}>
    <Circle cx={12} cy={5.4} r={1.85} fill={color} />
    <Circle cx={12} cy={12} r={1.85} fill={color} />
    <Circle cx={12} cy={18.6} r={1.85} fill={color} />
  </Base>
);

/** Solid calendar with punched-out day dots — used in the header and the sheet. */
export const CalendarIcon: React.FC<IconProps> = ({
  color = colors.white,
  holeColor = colors.bg,
  ...p
}) => (
  <Base {...p}>
    <Path
      d="M7.3 1.9v2.2M16.7 1.9v2.2"
      stroke={color}
      strokeWidth={1.9}
      strokeLinecap="round"
    />
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M6.1 3.3h11.8A4.1 4.1 0 0 1 22 7.4v10.5a4.1 4.1 0 0 1-4.1 4.1H6.1A4.1 4.1 0 0 1 2 17.9V7.4a4.1 4.1 0 0 1 4.1-4.1Zm-2.35 5.6h16.5v-1.5a2.6 2.6 0 0 0-2.35-2.6H6.1A2.6 2.6 0 0 0 3.75 7.4v1.5Z"
      fill={color}
    />
    <G fill={holeColor}>
      {[7.6, 12, 16.4].map(cx =>
        [13.1, 17.4].map(cy => (
          <Circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={1.15} />
        )),
      )}
    </G>
  </Base>
);

export const CartIcon: React.FC<IconProps> = ({
  color = colors.white,
  holeColor = colors.bg,
  ...p
}) => (
  <Base {...p}>
    <Path
      d="M2.6 3.1h2.1c.5 0 .93.35 1.03.84L6.2 6.1"
      stroke={color}
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M5.6 6.9h15.1c.85 0 1.48.79 1.3 1.62l-1.9 8.6a3.1 3.1 0 0 1-3.03 2.44H8.5a3.1 3.1 0 0 1-3.02-2.38L3.4 8.46A1.33 1.33 0 0 1 4.7 6.9h.9Zm4.55 6.55a.95.95 0 0 0 0 1.9h4.9a.95.95 0 0 0 0-1.9h-4.9Z"
      fill={color}
    />
    <Path
      d="M10.15 13.45h4.9a.95.95 0 0 1 0 1.9h-4.9a.95.95 0 0 1 0-1.9Z"
      fill={holeColor}
    />
  </Base>
);
