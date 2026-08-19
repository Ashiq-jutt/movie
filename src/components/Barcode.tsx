/* eslint-disable no-bitwise -- xorshift PRNG needs bit twiddling */
import React, { useMemo } from 'react';
import Svg, { Rect } from 'react-native-svg';
import { colors } from '../theme/colors';

type Props = {
  /** Any stable string; the same seed always draws the same bars. */
  seed: string;
  width: number;
  height: number;
  color?: string;
};

/** Small deterministic PRNG so a ticket keeps its barcode across renders. */
const makeRandom = (seed: string) => {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return ((h >>> 0) % 1000) / 1000;
  };
};

export const Barcode: React.FC<Props> = ({
  seed,
  width,
  height,
  color = colors.ticketValue,
}) => {
  const bars = useMemo(() => {
    const rand = makeRandom(seed);
    const out: { x: number; w: number }[] = [];
    let x = 0;
    while (x < 100) {
      const w = 0.7 + Math.round(rand() * 3) * 0.55;
      const gap = 0.7 + Math.round(rand() * 2) * 0.5;
      if (x + w > 100) {
        break;
      }
      out.push({ x, w });
      x += w + gap;
    }
    return out;
  }, [seed]);

  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 100 30"
      preserveAspectRatio="none"
    >
      {bars.map((b, i) => (
        <Rect key={i} x={b.x} y={0} width={b.w} height={30} fill={color} />
      ))}
    </Svg>
  );
};
