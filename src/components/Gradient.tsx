import React, { useId, useMemo } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import Svg, {
  Defs,
  LinearGradient,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';

export type GradientStop = {
  offset: number | string;
  color: string;
  opacity?: number;
};

type Point = { x: number; y: number };

type Props = {
  /** Shorthand for evenly spaced stops. */
  colors?: string[];
  /** Full control over offsets and per-stop alpha. */
  stops?: GradientStop[];
  /** Fractional box coordinates, like CSS gradients. */
  start?: Point;
  end?: Point;
  /** Radial gradient centred on `start` instead of a linear ramp. */
  radial?: boolean;
  /** Radial radius as a fraction of the box (uniform). */
  radius?: number;
  /** Independent radii, for the wide-but-shallow glows the mockups use. */
  radiusX?: number;
  radiusY?: number;
  style?: StyleProp<ViewStyle>;
};

const toStops = (colors?: string[], stops?: GradientStop[]): GradientStop[] => {
  if (stops?.length) {
    return stops;
  }
  const list = colors ?? [];
  if (list.length < 2) {
    const only = list[0] ?? 'transparent';
    return [
      { offset: 0, color: only },
      { offset: 1, color: only },
    ];
  }
  return list.map((color, i) => ({ offset: i / (list.length - 1), color }));
};

const pct = (v: number | string) =>
  typeof v === 'string' ? v : `${Math.round(v * 10000) / 100}%`;

/**
 * SVG keeps colour and alpha in separate attributes, and react-native-svg
 * ignores the alpha channel of an `rgba()` string in `stopColor` — which
 * silently turns a fade-to-transparent into a flat fill. Split it out here so
 * callers can still write plain `rgba()`.
 */
const splitAlpha = (color: string): { color: string; alpha: number } => {
  const m =
    /^rgba\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)$/i.exec(
      color,
    );
  if (m) {
    return { color: `rgb(${m[1]},${m[2]},${m[3]})`, alpha: Number(m[4]) };
  }
  // #rrggbbaa / #rgba
  const hex8 = /^#([0-9a-f]{6})([0-9a-f]{2})$/i.exec(color);
  if (hex8) {
    return { color: `#${hex8[1]}`, alpha: parseInt(hex8[2], 16) / 255 };
  }
  return { color, alpha: 1 };
};

/**
 * Gradient fill layer backed by react-native-svg.
 *
 * It fills its parent edge to edge; give the *parent* a borderRadius plus
 * `overflow: 'hidden'` to round it, which keeps corners perfectly circular
 * instead of stretching with the box.
 *
 * react-native-svg is used rather than react-native-linear-gradient because
 * the latter still ships without a codegen spec and therefore only reaches
 * the new architecture through the legacy interop shim.
 */
export const Gradient: React.FC<Props> = ({
  colors,
  stops,
  start = { x: 0, y: 0 },
  end = { x: 1, y: 1 },
  radial = false,
  radius = 0.5,
  radiusX,
  radiusY,
  style,
}) => {
  /* useId keeps <Defs> ids unique per instance, so a Fast Refresh module
     reset can never make two gradients share a url(#…) target. */
  const id = `grad${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const resolved = useMemo(() => toStops(colors, stops), [colors, stops]);

  const stopEls = resolved.map((s, i) => {
    const { color, alpha } = splitAlpha(s.color);
    return (
      <Stop
        key={i}
        offset={pct(s.offset)}
        stopColor={color}
        stopOpacity={alpha * (s.opacity ?? 1)}
      />
    );
  });

  return (
    <View style={[StyleSheet.absoluteFill, style]} pointerEvents="none">
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <Defs>
          {radial ? (
            <RadialGradient
              id={id}
              cx={pct(start.x)}
              cy={pct(start.y)}
              rx={pct(radiusX ?? radius)}
              ry={pct(radiusY ?? radius)}
            >
              {stopEls}
            </RadialGradient>
          ) : (
            <LinearGradient
              id={id}
              x1={pct(start.x)}
              y1={pct(start.y)}
              x2={pct(end.x)}
              y2={pct(end.y)}
            >
              {stopEls}
            </LinearGradient>
          )}
        </Defs>
        <Rect x={0} y={0} width={100} height={100} fill={`url(#${id})`} />
      </Svg>
    </View>
  );
};
