import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { colors } from '../theme/colors';
import { dRaw } from '../theme/metrics';

/**
 * The glowing cinema screen. The curve is the quadratic that fits the mockup
 * exactly (M40,285 Q300,175 562,285 in design-px space); the bloom is three
 * stacked strokes rather than a blur, which keeps it on the GPU.
 */
const VIEW_W = 603;
const VIEW_H = 130;
const CURVE = 'M40 115 Q300 5 562 115';

export const ARC_HEIGHT = dRaw(VIEW_H);

export const ScreenArc: React.FC<{ style?: StyleProp<ViewStyle> }> = ({
  style,
}) => (
  <View style={[styles.root, style]} pointerEvents="none">
    <Svg
      width="100%"
      height={ARC_HEIGHT}
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      preserveAspectRatio="xMidYMid meet"
    >
      <Path
        d={CURVE}
        stroke={colors.neonPink}
        strokeWidth={26}
        strokeOpacity={0.09}
        strokeLinecap="round"
        fill="none"
      />
      <Path
        d={CURVE}
        stroke={colors.neonPink}
        strokeWidth={15}
        strokeOpacity={0.2}
        strokeLinecap="round"
        fill="none"
      />
      <Path
        d={CURVE}
        stroke={colors.neonPink}
        strokeWidth={7}
        strokeLinecap="round"
        fill="none"
      />
    </Svg>
  </View>
);

const styles = StyleSheet.create({
  root: { width: '100%', height: ARC_HEIGHT },
});
