import React, { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ImageResizeMode,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { Gradient } from './Gradient';
import { colors, brandGradient } from '../theme/colors';
import { f } from '../theme/metrics';
import { fonts } from '../theme/typography';

type Props = {
  uri: string;
  title: string;
  radius?: number;
  resizeMode?: ImageResizeMode;
  style?: StyleProp<ViewStyle>;
  /** Dims the artwork so overlaid copy stays legible. */
  dim?: number;
};

/**
 * Artwork is streamed from the TMDB CDN. If a fetch fails the tile falls back
 * to the brand gradient with the title set in it, so the grid never shows a
 * broken frame.
 */
export const MoviePoster: React.FC<Props> = ({
  uri,
  title,
  radius = 0,
  resizeMode = 'cover',
  style,
  dim,
}) => {
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading');

  return (
    <View style={[styles.root, { borderRadius: radius }, style]}>
      <Gradient
        colors={[colors.gradMid, colors.gradEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      {state !== 'failed' && (
        <Image
          source={{ uri }}
          resizeMode={resizeMode}
          style={StyleSheet.absoluteFill}
          onLoad={() => setState('ready')}
          onError={() => setState('failed')}
        />
      )}

      {state === 'loading' && (
        <View style={styles.center}>
          <ActivityIndicator color={colors.teal} />
        </View>
      )}

      {state === 'failed' && (
        <View style={styles.center}>
          <Gradient
            colors={brandGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
          <Text style={styles.fallback} numberOfLines={3}>
            {title}
          </Text>
        </View>
      )}

      {dim ? (
        <View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: `rgba(10,6,24,${dim})` },
          ]}
        />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    overflow: 'hidden',
    backgroundColor: colors.bgHomeMid,
  },
  center: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
  },
  fallback: {
    fontFamily: fonts.semiBold,
    fontSize: f(22),
    lineHeight: f(30),
    color: colors.white,
    textAlign: 'center',
  },
});
