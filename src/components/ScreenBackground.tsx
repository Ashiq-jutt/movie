import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { Gradient } from './Gradient';
import { colors } from '../theme/colors';

type Variant = 'home' | 'flat' | 'ticket';

type Props = {
  variant?: Variant;
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
};

/**
 * The mockups sit on a deep indigo base with two soft colour bleeds — a cool
 * blue on the left flank and a magenta at the bottom right. Reproduced as a
 * base ramp plus two elliptical glows.
 */
export const ScreenBackground: React.FC<Props> = ({
  variant = 'flat',
  style,
  children,
}) => (
  <View style={[styles.root, style]}>
    {variant === 'home' && (
      <>
        <Gradient
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          stops={[
            { offset: 0, color: colors.bgHomeTop },
            { offset: 0.18, color: colors.bgHomeUpper },
            { offset: 0.5, color: colors.bgHomeMid },
            { offset: 0.78, color: colors.bgHomeLower },
            { offset: 1, color: colors.bgHomeBottom },
          ]}
        />
        <Gradient
          radial
          start={{ x: 0, y: 0.37 }}
          radiusX={0.58}
          radiusY={0.3}
          stops={[
            { offset: 0, color: colors.glowBlue },
            { offset: 1, color: colors.glowBlue, opacity: 0 },
          ]}
        />
        <Gradient
          radial
          start={{ x: 1, y: 0.68 }}
          radiusX={0.52}
          radiusY={0.22}
          stops={[
            { offset: 0, color: colors.glowMagenta },
            { offset: 1, color: colors.glowMagenta, opacity: 0 },
          ]}
        />
      </>
    )}

    {variant === 'ticket' && (
      <>
        <Gradient
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          stops={[
            { offset: 0, color: colors.bgTicketTop },
            { offset: 0.55, color: colors.bgTicketMid },
            { offset: 1, color: colors.bgTicketBottom },
          ]}
        />
        <Gradient
          radial
          start={{ x: 0.5, y: 0.52 }}
          radius={0.62}
          stops={[
            { offset: 0, color: colors.glowViolet },
            { offset: 1, color: colors.glowViolet, opacity: 0 },
          ]}
        />
      </>
    )}

    {variant === 'flat' && (
      <>
        <View style={styles.flat} />
        <Gradient
          radial
          start={{ x: 0.5, y: 0.46 }}
          radiusX={0.7}
          radiusY={0.42}
          stops={[
            { offset: 0, color: 'rgba(64,40,116,0.32)' },
            { offset: 1, color: 'rgba(64,40,116,0)' },
          ]}
        />
      </>
    )}

    {children}
  </View>
);

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  flat: { ...StyleSheet.absoluteFill, backgroundColor: colors.bg },
});
