import React, { useId } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, {
  ClipPath,
  Defs,
  G,
  Image as SvgImage,
  LinearGradient,
  Path,
  Rect,
  Stop,
} from 'react-native-svg';
import { colors } from '../theme/colors';
import { d } from '../theme/metrics';

/* The mockup stacks a wider, dimmed ticket silhouette behind the live one,
   so the card reads as the top of a deck. */
const W = 535;
const H = 650;
const NOTCH_R = 36;
const RADIUS = 26;
const TEAR_Y = 458;

const PLATE_PATH = [
  `M${RADIUS},0`,
  `H${W - RADIUS}`,
  `A${RADIUS},${RADIUS} 0 0 1 ${W},${RADIUS}`,
  `V${TEAR_Y - NOTCH_R}`,
  `A${NOTCH_R},${NOTCH_R} 0 0 0 ${W},${TEAR_Y + NOTCH_R}`,
  `V${H - RADIUS}`,
  `A${RADIUS},${RADIUS} 0 0 1 ${W - RADIUS},${H}`,
  `H${RADIUS}`,
  `A${RADIUS},${RADIUS} 0 0 1 0,${H - RADIUS}`,
  `V${TEAR_Y + NOTCH_R}`,
  `A${NOTCH_R},${NOTCH_R} 0 0 0 0,${TEAR_Y - NOTCH_R}`,
  `V${RADIUS}`,
  `A${RADIUS},${RADIUS} 0 0 1 ${RADIUS},0`,
  'Z',
].join(' ');

export const TicketBackPlate: React.FC<{ uri: string; scale?: number }> = ({
  uri,
  scale = 1,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const ids = { clip: `pclip${uid}`, edge: `pedge${uid}` };

  return (
    <View style={[styles.root, { top: d(49) * scale }]} pointerEvents="none">
      <Svg width={d(W) * scale} height={d(H) * scale} viewBox={`0 0 ${W} ${H}`}>
        <Defs>
          <ClipPath id={ids.clip}>
            <Path d={PLATE_PATH} />
          </ClipPath>
          <LinearGradient id={ids.edge} x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={colors.teal} stopOpacity={0.28} />
            <Stop offset="100%" stopColor="#8A7CC8" stopOpacity={0} />
          </LinearGradient>
        </Defs>
        <G clipPath={`url(#${ids.clip})`} opacity={0.42}>
          <Rect x={0} y={0} width={W} height={H} fill={colors.bgHomeMid} />
          <SvgImage
            href={{ uri }}
            x={0}
            y={0}
            width={W}
            height={H}
            preserveAspectRatio="xMidYMid slice"
          />
          <Rect
            x={0}
            y={0}
            width={W}
            height={H}
            fill={colors.bgTicketTop}
            opacity={0.45}
          />
        </G>
        <Path
          d={PLATE_PATH}
          stroke={`url(#${ids.edge})`}
          strokeWidth={2}
          fill="none"
        />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    alignSelf: 'center',
  },
});
