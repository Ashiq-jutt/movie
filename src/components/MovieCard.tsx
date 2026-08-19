import React from 'react';
import { StyleSheet, View } from 'react-native';
import { MoviePoster } from './MoviePoster';
import { PressableScale } from './PressableScale';
import { Movie } from '../data/movies';
import { d } from '../theme/metrics';
import { colors } from '../theme/colors';

/** 155 x 192 design px tiles on a 30 px gutter, straight off the home mockup. */
export const CARD_WIDTH = d(155);
export const CARD_HEIGHT = d(192);
export const CARD_GAP = d(30);
const RADIUS = d(26);

type Props = {
  movie: Movie;
  onPress: (movie: Movie) => void;
};

export const MovieCard: React.FC<Props> = ({ movie, onPress }) => (
  <PressableScale
    onPress={() => onPress(movie)}
    accessibilityRole="button"
    accessibilityLabel={movie.title}
    style={styles.root}
  >
    <View style={styles.shadow}>
      <MoviePoster
        uri={movie.poster}
        title={movie.title}
        radius={RADIUS}
        style={styles.poster}
      />
    </View>
  </PressableScale>
);

const styles = StyleSheet.create({
  root: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    marginRight: CARD_GAP,
  },
  shadow: {
    width: '100%',
    height: '100%',
    borderRadius: RADIUS,
    shadowColor: colors.shadow,
    shadowOpacity: 0.45,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  poster: {
    width: '100%',
    height: '100%',
  },
});
