import React from 'react';
import { StyleProp, StyleSheet, ViewStyle } from 'react-native';
import { PressableScale } from './PressableScale';
import { NeonBorder } from './NeonBorder';
import { colors } from '../theme/colors';
import { d } from '../theme/metrics';

type Props = {
  onPress?: () => void;
  size?: number;
  /** Glassy on photography, near-solid on flat backgrounds. */
  tone?: 'glass' | 'dark';
  ring?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  children: React.ReactNode;
};

/** 68 design px round button used for back / overflow / calendar actions. */
export const CircleButton: React.FC<Props> = ({
  onPress,
  size = d(68),
  tone = 'glass',
  ring = true,
  style,
  accessibilityLabel,
  children,
}) => (
  <PressableScale
    onPress={onPress}
    accessibilityRole="button"
    accessibilityLabel={accessibilityLabel}
    hitSlop={8}
    style={[
      styles.root,
      tone === 'glass' ? styles.glass : styles.dark,
      { width: size, height: size, borderRadius: size / 2 },
      style,
    ]}
  >
    {ring && <NeonBorder circle width={StyleSheet.hairlineWidth * 4} />}
    {children}
  </PressableScale>
);

const styles = StyleSheet.create({
  root: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  glass: { backgroundColor: colors.glassFillStrong },
  dark: { backgroundColor: 'rgba(30,20,58,0.92)' },
});
