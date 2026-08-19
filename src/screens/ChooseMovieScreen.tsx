import React, { useMemo, useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { ScreenBackground } from '../components/ScreenBackground';
import { SearchBar } from '../components/SearchBar';
import { SectionHeader } from '../components/SectionHeader';
import { CARD_GAP, CARD_WIDTH, MovieCard } from '../components/MovieCard';
import { TAB_BAR_HEIGHT } from '../components/TabBar';
import { allMovies, Movie, sections } from '../data/movies';
import { useBooking } from '../context/BookingContext';
import { colors } from '../theme/colors';
import { d, layout } from '../theme/metrics';
import { type } from '../theme/typography';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export const ChooseMovieScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const insets = useSafeAreaInsets();
  const { setMovie } = useBooking();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return null;
    }
    return allMovies.filter(m =>
      `${m.title} ${m.subtitle ?? ''} ${m.genres.join(' ')}`
        .toLowerCase()
        .includes(q),
    );
  }, [query]);

  const open = (movie: Movie) => {
    setMovie(movie);
    navigation.navigate('MovieDetail', { movieId: movie.id });
  };

  const bottomPad = TAB_BAR_HEIGHT + insets.bottom + d(40);

  return (
    <ScreenBackground variant="home">
      <View style={{ paddingTop: insets.top }}>
        <View style={styles.titleRow}>
          <Text style={type.screenTitle}>Choose Movie</Text>
        </View>
        <View style={styles.search}>
          <SearchBar value={query} onChangeText={setQuery} />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: bottomPad }}
      >
        {results ? (
          <View style={styles.resultsWrap}>
            <SectionHeader
              title={
                results.length
                  ? `${results.length} result${results.length > 1 ? 's' : ''}`
                  : 'No matches'
              }
            />
            {results.length ? (
              <View style={styles.grid}>
                {results.map(movie => (
                  <MovieCard key={movie.id} movie={movie} onPress={open} />
                ))}
              </View>
            ) : (
              <Text style={[type.body, styles.empty]}>
                Nothing playing under “{query.trim()}”. Try another title.
              </Text>
            )}
          </View>
        ) : (
          sections.map(section => (
            <View key={section.title} style={styles.section}>
              <SectionHeader title={section.title} />
              <FlatList
                horizontal
                data={section.data}
                keyExtractor={m => m.id}
                showsHorizontalScrollIndicator={false}
                decelerationRate="fast"
                snapToInterval={CARD_WIDTH + CARD_GAP}
                snapToAlignment="start"
                contentContainerStyle={styles.rail}
                renderItem={({ item }) => (
                  <MovieCard movie={item} onPress={open} />
                )}
              />
            </View>
          ))
        )}
      </ScrollView>
    </ScreenBackground>
  );
};

const styles = StyleSheet.create({
  titleRow: {
    height: d(68),
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: d(12),
  },
  search: {
    marginTop: d(30),
    marginBottom: d(34),
  },
  section: {
    marginBottom: d(46),
  },
  rail: {
    paddingLeft: layout.gutter,
    paddingRight: layout.gutter - CARD_GAP,
  },
  resultsWrap: {
    marginTop: d(6),
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingLeft: layout.gutter,
    paddingRight: layout.gutter - CARD_GAP,
    rowGap: CARD_GAP,
  },
  empty: {
    marginHorizontal: layout.gutter,
    color: colors.textMuted,
  },
});
