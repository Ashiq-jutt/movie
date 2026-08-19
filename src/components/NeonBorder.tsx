import React, { useId, useState } from 'react';
import {
  LayoutChangeEvent,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import Svg, {
  Circle,
  Defs,
  LinearGradient,
  Path,
  Stop,
} from 'react-native-svg';
import { colors } from '../theme/colors';
import { Corners, roundedRect } from '../utils/path';

type Props = {
  /** Corner radius, or [tl, tr, br, bl]. Ignored when `circle` is set. */
  corners?: Corners;
  circle?: boolean;
  width?: number;
  /** Skip the layout pass when the size is already known. */
  size?: { width: number; height: number };
  /** Where the bright end of the ring sits, in fractional box coordinates. */
  start?: { x: number; y: number };
  end?: { x: number; y: number };
  color?: string;
  style?: StyleProp<ViewStyle>;
};

/**
 * The mockups edge almost every raised surface — circle buttons, date chips,
 * the ticket card, the Buy button — with the same neon hairline: bright teal
 * at the top-left, dissolving to nothing by the bottom-right.
 */
export const NeonBorder: React.FC<Props> = ({
  corners = 0,
  circle = false,
  width = StyleSheet.hairlineWidth * 3,
  size,
  start = { x: 0.1, y: 0 },
  end = { x: 0.95, y: 1 },
  color = colors.teal,
  style,
}) => {
  const id = `ring${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const [measured, setMeasured] = useState<{
    width: number;
    height: number;
  } | null>(size ?? null);

  const onLayout = (e: LayoutChangeEvent) => {
    const { width: w, height: h } = e.nativeEvent.layout;
    if (!measured || measured.width !== w || measured.height !== h) {
      setMeasured({ width: w, height: h });
    }
  };

  const w = size?.width ?? measured?.width ?? 0;
  const h = size?.height ?? measured?.height ?? 0;
  const inset = width / 2;

  return (
    <View
      style={[StyleSheet.absoluteFill, style]}
      pointerEvents="none"
      onLayout={size ? undefined : onLayout}
    >
      {w > 0 && h > 0 ? (
        <Svg width={w} height={h}>
          <Defs>
            <LinearGradient
              id={id}
              x1={`${start.x * 100}%`}
              y1={`${start.y * 100}%`}
              x2={`${end.x * 100}%`}
              y2={`${end.y * 100}%`}
            >
              <Stop offset="0%" stopColor={color} stopOpacity={1} />
              <Stop offset="34%" stopColor={colors.tealDim} stopOpacity={0.6} />
              <Stop offset="66%" stopColor="#8A7CC8" stopOpacity={0.16} />
              <Stop offset="100%" stopColor="#8A7CC8" stopOpacity={0} />
            </LinearGradient>
          </Defs>
          {circle ? (
            <Circle
              cx={w / 2}
              cy={h / 2}
              r={Math.min(w, h) / 2 - inset}
              stroke={`url(#${id})`}
              strokeWidth={width}
              fill="none"
            />
          ) : (
            <Path
              d={roundedRect(inset, inset, w - width, h - width, corners)}
              stroke={`url(#${id})`}
              strokeWidth={width}
              fill="none"
            />
          )}
        </Svg>
      ) : null}
    </View>
  );
};
