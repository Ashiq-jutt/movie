import React, { useId } from 'react';
import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import Svg, {
  ClipPath,
  Defs,
  G,
  Image as SvgImage,
  LinearGradient,
  Line,
  Path,
  Rect,
  Stop,
} from 'react-native-svg';
import { Barcode } from './Barcode';
import { timeToClock } from '../data/showtimes';
import { colors } from '../theme/colors';
import { d, dRaw, f } from '../theme/metrics';
import { fonts } from '../theme/typography';
import type { Ticket } from '../context/BookingContext';

/* Card geometry in design px, straight off design/2.png. */
const CARD_W = 386;
const CARD_H = 711;
const POSTER_H = 507; // dashed tear line
const NOTCH_R = 36; // semicircular bites on both edges
const RADIUS = 26;

export const TICKET_WIDTH = d(CARD_W);
export const TICKET_HEIGHT = d(CARD_H);
export const TICKET_ASPECT = CARD_W / CARD_H;

/** Rounded card outline with a semicircular notch cut into each side. */
const silhouette = (w: number, h: number, r: number, notchY: number) =>
  [
    `M${r},0`,
    `H${w - r}`,
    `A${r},${r} 0 0 1 ${w},${r}`,
    `V${notchY - NOTCH_R}`,
    `A${NOTCH_R},${NOTCH_R} 0 0 0 ${w},${notchY + NOTCH_R}`,
    `V${h - r}`,
    `A${r},${r} 0 0 1 ${w - r},${h}`,
    `H${r}`,
    `A${r},${r} 0 0 1 0,${h - r}`,
    `V${notchY + NOTCH_R}`,
    `A${NOTCH_R},${NOTCH_R} 0 0 0 0,${notchY - NOTCH_R}`,
    `V${r}`,
    `A${r},${r} 0 0 1 ${r},0`,
    'Z',
  ].join(' ');

const CARD_PATH = silhouette(CARD_W, CARD_H, RADIUS, POSTER_H);

type Props = {
  ticket: Ticket;
  style?: StyleProp<ViewStyle>;
  width?: number;
};

export const TicketCard: React.FC<Props> = ({
  ticket,
  style,
  width = TICKET_WIDTH,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const ids = {
    clip: `tclip${uid}`,
    stub: `tstub${uid}`,
    ring: `tring${uid}`,
    fallback: `tfall${uid}`,
    scrim: `tscrim${uid}`,
  };

  const scale = width / TICKET_WIDTH;
  const height = TICKET_HEIGHT * scale;
  const u = (designPx: number) => dRaw(designPx) * scale; // design px -> dp on this card
  const ts = (designPx: number) => f(designPx) * scale; // design px -> font size on this card

  /* Ticket copy is set smaller than the detail screen's: 24 design px for the
     title, 20 for the subtitle, 24 for the stub. */
  const titleStyle = {
    fontFamily: fonts.bold,
    fontSize: ts(24),
    lineHeight: ts(33),
    color: colors.white,
    textAlign: 'center' as const,
  };
  const subtitleStyle = {
    fontFamily: fonts.regular,
    fontSize: ts(20),
    lineHeight: ts(29),
    color: colors.textSecondary,
    textAlign: 'center' as const,
  };
  const labelStyle = {
    fontFamily: fonts.semiBold,
    fontSize: ts(20),
    color: colors.ticketLabel,
  };
  const valueStyle = {
    fontFamily: fonts.regular,
    fontSize: ts(20),
    color: colors.ticketValue,
  };

  const { movie, date, time, seats, row } = ticket;

  return (
    <View style={[{ width, height }, styles.root, style]}>
      <Svg width={width} height={height} viewBox={`0 0 ${CARD_W} ${CARD_H}`}>
        <Defs>
          <ClipPath id={ids.clip}>
            <Path d={CARD_PATH} />
          </ClipPath>
          <LinearGradient id={ids.fallback} x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={colors.gradStart} />
            <Stop offset="100%" stopColor={colors.gradEnd} />
          </LinearGradient>
          <LinearGradient id={ids.stub} x1="0%" y1="0%" x2="85%" y2="100%">
            <Stop offset="0%" stopColor={colors.stubTopLeft} />
            <Stop offset="45%" stopColor={colors.stubTopRight} />
            <Stop offset="100%" stopColor={colors.stubBottomLeft} />
          </LinearGradient>
          <LinearGradient id={ids.scrim} x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor="#1B0C33" stopOpacity={0.72} />
            <Stop offset="100%" stopColor="#1B0C33" stopOpacity={0} />
          </LinearGradient>
          <LinearGradient id={ids.ring} x1="6%" y1="0%" x2="96%" y2="70%">
            <Stop offset="0%" stopColor={colors.teal} stopOpacity={1} />
            <Stop offset="30%" stopColor={colors.tealDim} stopOpacity={0.7} />
            <Stop offset="70%" stopColor="#8A7CC8" stopOpacity={0.18} />
            <Stop offset="100%" stopColor="#8A7CC8" stopOpacity={0} />
          </LinearGradient>
        </Defs>

        <G clipPath={`url(#${ids.clip})`}>
          {/* Fallback ramp sits underneath, so a failed fetch still looks intentional. */}
          <Rect
            x={0}
            y={0}
            width={CARD_W}
            height={POSTER_H}
            fill={`url(#${ids.fallback})`}
          />
          <SvgImage
            href={{ uri: movie.hero }}
            x={0}
            y={0}
            width={CARD_W}
            height={POSTER_H}
            preserveAspectRatio="xMidYMid slice"
          />
          <Rect
            x={0}
            y={0}
            width={CARD_W}
            height={170}
            fill={`url(#${ids.scrim})`}
          />
          <Rect
            x={0}
            y={POSTER_H}
            width={CARD_W}
            height={CARD_H - POSTER_H}
            fill={`url(#${ids.stub})`}
          />
        </G>

        <Line
          x1={NOTCH_R + 6}
          y1={POSTER_H}
          x2={CARD_W - NOTCH_R - 6}
          y2={POSTER_H}
          stroke={colors.ticketDash}
          strokeWidth={3}
          strokeDasharray="12,12"
          strokeLinecap="round"
        />

        <Path
          d={CARD_PATH}
          stroke={`url(#${ids.ring})`}
          strokeWidth={2.6}
          fill="none"
        />
      </Svg>

      {/* Title block over the artwork */}
      <View
        style={[styles.titleBlock, { top: u(34), paddingHorizontal: u(20) }]}
      >
        <Text style={titleStyle} numberOfLines={1}>
          {movie.title}
        </Text>
        {movie.subtitle ? (
          <Text style={subtitleStyle} numberOfLines={1}>
            {movie.subtitle}
          </Text>
        ) : null}
      </View>

      {/* Stub details */}
      <View
        style={[
          styles.stub,
          { top: u(POSTER_H), paddingHorizontal: u(53), paddingTop: u(24) },
        ]}
      >
        {/* Two columns; the second starts 56% across, as in the mockup. */}
        <View style={styles.stubRow}>
          <Text style={[valueStyle, styles.colLeft]} numberOfLines={1}>
            <Text style={labelStyle}>Date: </Text>
            {date.full}
          </Text>
          <Text style={[valueStyle, styles.colRight]} numberOfLines={1}>
            <Text style={labelStyle}>Time: </Text>
            {timeToClock(time.label)}
          </Text>
        </View>

        <View style={[styles.stubRow, { marginTop: u(13) }]}>
          <Text style={[valueStyle, styles.colLeft]} numberOfLines={1}>
            <Text style={labelStyle}>Row: </Text>
            {row}
          </Text>
          <Text style={[valueStyle, styles.colRight]} numberOfLines={1}>
            <Text style={labelStyle}>Seats: </Text>
            {seats.map(s => s.number).join(' , ')}
          </Text>
        </View>

        <View style={[styles.barcode, { marginTop: u(14) }]}>
          <Barcode seed={ticket.id} width={u(270)} height={u(74)} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    shadowColor: '#0B0520',
    shadowOpacity: 0.5,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 12 },
    elevation: 14,
  },
  titleBlock: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  stub: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  stubRow: {
    flexDirection: 'row',
  },
  colLeft: { width: '56%' },
  colRight: { width: '44%' },
  barcode: {
    alignItems: 'center',
  },
});
