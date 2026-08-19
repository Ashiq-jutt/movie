import React from 'react';
import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { Gradient } from './Gradient';
import { NeonBorder } from './NeonBorder';
import { PressableScale } from './PressableScale';
import { colors } from '../theme/colors';
import { d } from '../theme/metrics';
import { type } from '../theme/typography';

type Props = {
  selected?: boolean;
  onPress?: () => void;
  width: number;
  height: number;
  radius?: number;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  children: React.ReactNode;
};

/**
 * Date and time pills. Idle they are a near-black indigo card edged with the
 * neon hairline; selected they take the magenta→violet brand ramp.
 */
export const Chip: React.FC<Props> = ({
  selected = false,
  onPress,
  width,
  height,
  radius = d(15),
  style,
  accessibilityLabel,
  children,
}) => (
  <PressableScale
    onPress={onPress}
    accessibilityRole="button"
    accessibilityState={{ selected }}
    accessibilityLabel={accessibilityLabel}
    to={0.93}
    style={[
      styles.root,
      { width, height, borderRadius: radius },
      selected && styles.selectedShadow,
      style,
    ]}
  >
    {selected ? (
      <Gradient
        colors={[colors.chipSelStart, colors.gradMid, colors.chipSelEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
    ) : (
      <>
        <Gradient
          colors={[colors.chipTop, colors.chipBottom]}
          start={{ x: 0.2, y: 0 }}
          end={{ x: 0.8, y: 1 }}
        />
        <NeonBorder corners={radius} width={d(3)} />
      </>
    )}
    <View style={styles.content}>{children}</View>
  </PressableScale>
);

type DateChipProps = {
  weekday: string;
  day: string;
  selected: boolean;
  onPress: () => void;
  width: number;
  height: number;
};

export const DateChip: React.FC<DateChipProps> = ({
  weekday,
  day,
  selected,
  onPress,
  width,
  height,
}) => (
  <Chip
    selected={selected}
    onPress={onPress}
    width={width}
    height={height}
    accessibilityLabel={`${weekday} ${day}`}
  >
    <Text style={type.chipDay}>{weekday}</Text>
    <Text style={type.chipDate}>{day}</Text>
  </Chip>
);

type TimeChipProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
  width: number;
  height: number;
};

export const TimeChip: React.FC<TimeChipProps> = ({
  label,
  selected,
  onPress,
  width,
  height,
}) => (
  <Chip
    selected={selected}
    onPress={onPress}
    width={width}
    height={height}
    radius={d(13)}
    accessibilityLabel={`${label} showing`}
  >
    <Text style={type.chipTime}>{label}</Text>
  </Chip>
);

const styles = StyleSheet.create({
  root: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedShadow: {
    shadowColor: colors.chipSelStart,
    shadowOpacity: 0.5,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
});
