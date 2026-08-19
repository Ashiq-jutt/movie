import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { PressableScale } from './PressableScale';
import { colors } from '../theme/colors';
import { d } from '../theme/metrics';
import { SEAT_H, SEAT_W } from '../data/seats';
import { roundedRect } from '../utils/path';

export const SEAT_WIDTH = d(SEAT_W);
export const SEAT_HEIGHT = d(SEAT_H);

/**
 * Armchair glyph traced off the mockup: a U of armrests and cushion with the
 * backrest floating inside it. Drawn as one even-odd path so it needs no
 * backdrop colour to punch the gaps.
 */
const SEAT_PATH = [
  roundedRect(0, 0, SEAT_W, SEAT_H, [8, 8, 13, 13]), // arms + cushion
  roundedRect(9, -8, 29, 33.5, [0, 0, 6, 6]), // hollow between the arms
  roundedRect(11, 0, 25, 23.5, [7, 7, 6, 6]), // backrest
].join(' ');

export type SeatVisualState = 'available' | 'reserved' | 'selected';

const FILL: Record<SeatVisualState, string> = {
  available: colors.seatAvailable,
  reserved: colors.seatReserved,
  selected: colors.seatSelected,
};

type Props = {
  state: SeatVisualState;
  onPress?: () => void;
  label?: string;
};

export const Seat: React.FC<Props> = memo(({ state, onPress, label }) => {
  const disabled = state === 'reserved';
  return (
    <PressableScale
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      to={0.86}
      hitSlop={4}
      accessibilityRole="button"
      accessibilityState={{ selected: state === 'selected', disabled }}
      accessibilityLabel={label}
      style={styles.root}
    >
      <Svg
        width={SEAT_WIDTH}
        height={SEAT_HEIGHT}
        viewBox={`0 0 ${SEAT_W} ${SEAT_H}`}
      >
        <Path d={SEAT_PATH} fill={FILL[state]} fillRule="evenodd" />
      </Svg>
      {state === 'selected' && (
        <View style={styles.glow} pointerEvents="none" />
      )}
    </PressableScale>
  );
});

Seat.displayName = 'Seat';

const styles = StyleSheet.create({
  root: {
    width: SEAT_WIDTH,
    height: SEAT_HEIGHT,
  },
  glow: {
    ...StyleSheet.absoluteFill,
    borderRadius: d(13),
    shadowColor: colors.seatSelected,
    shadowOpacity: 0.85,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 0 },
    elevation: 6,
  },
});
