import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScreenBackground } from '../components/ScreenBackground';
import { Gradient } from '../components/Gradient';
import { NeonBorder } from '../components/NeonBorder';
import { PressableScale } from '../components/PressableScale';
import { MoviePoster } from '../components/MoviePoster';
import { TAB_BAR_HEIGHT } from '../components/TabBar';
import { PinIcon } from '../icons';
import { allMovies, Movie } from '../data/movies';
import { useBooking } from '../context/BookingContext';
import { colors } from '../theme/colors';
import { d, layout } from '../theme/metrics';
import { type } from '../theme/typography';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const Shell: React.FC<{ title: string; children: React.ReactNode }> = ({
  title,
  children,
}) => {
  const insets = useSafeAreaInsets();
  return (
    <ScreenBackground variant="home">
      <View style={{ paddingTop: insets.top }}>
        <View style={styles.titleRow}>
          <Text style={type.screenTitle}>{title}</Text>
        </View>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: TAB_BAR_HEIGHT + insets.bottom + d(40),
        }}
      >
        {children}
      </ScrollView>
    </ScreenBackground>
  );
};

const Card: React.FC<{ children: React.ReactNode; onPress?: () => void }> = ({
  children,
  onPress,
}) => (
  <PressableScale onPress={onPress} to={0.97} style={styles.card}>
    <Gradient
      colors={[colors.chipTop, colors.chipBottom]}
      start={{ x: 0.2, y: 0 }}
      end={{ x: 0.8, y: 1 }}
    />
    <NeonBorder corners={d(28)} width={d(3)} />
    {children}
  </PressableScale>
);

const CINEMAS = [
  { name: 'Odeon Luxe · Leicester Square', distance: '1.2 km', screens: 9 },
  { name: 'Cineworld · The O2', distance: '4.8 km', screens: 12 },
  { name: 'Everyman · Baker Street', distance: '2.4 km', screens: 4 },
  { name: 'BFI IMAX · Waterloo', distance: '3.1 km', screens: 1 },
  { name: 'Picturehouse Central', distance: '1.6 km', screens: 7 },
];

export const CinemasScreen: React.FC = () => (
  <Shell title="Cinemas">
    {CINEMAS.map(c => (
      <Card key={c.name}>
        <View style={styles.cinemaRow}>
          <View style={styles.pin}>
            <PinIcon size={d(34)} color={colors.teal} />
          </View>
          <View style={styles.flex}>
            <Text style={type.bodyStrong} numberOfLines={1}>
              {c.name}
            </Text>
            <Text style={type.legend}>
              {c.distance} away · {c.screens} screens
            </Text>
          </View>
        </View>
      </Card>
    ))}
  </Shell>
);

export const CategoriesScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const { setMovie } = useBooking();

  const genres = Array.from(
    allMovies.reduce((acc, m) => {
      m.genres.forEach(g => acc.set(g, [...(acc.get(g) ?? []), m]));
      return acc;
    }, new Map<string, Movie[]>()),
  ).sort((a, b) => b[1].length - a[1].length);

  const open = (movie: Movie) => {
    setMovie(movie);
    navigation.navigate('MovieDetail', { movieId: movie.id });
  };

  return (
    <Shell title="Categories">
      {genres.map(([genre, films]) => (
        <View key={genre} style={styles.genreBlock}>
          <Text style={[type.section, styles.genreTitle]}>{genre}</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.genreRail}
          >
            {films.map(movie => (
              <PressableScale
                key={movie.id}
                onPress={() => open(movie)}
                style={styles.genreCard}
              >
                <MoviePoster
                  uri={movie.poster}
                  title={movie.title}
                  radius={d(22)}
                  style={styles.genrePoster}
                />
              </PressableScale>
            ))}
          </ScrollView>
        </View>
      ))}
    </Shell>
  );
};

export const ProfileScreen: React.FC = () => {
  const { tickets } = useBooking();
  const spend = tickets.reduce((sum, t) => sum + t.total, 0);

  return (
    <Shell title="Profile">
      <Card>
        <View style={styles.profileHead}>
          <View style={styles.avatar}>
            <Text style={type.movieTitle}>JP</Text>
          </View>
          <View style={styles.flex}>
            <Text style={type.bodyStrong}>Jalopy Pro</Text>
            <Text style={type.legend}>jalopypro@gmail.com</Text>
          </View>
        </View>
        <View style={styles.stats}>
          <Stat label="Tickets" value={String(tickets.length)} />
          <Stat
            label="Seats"
            value={String(tickets.reduce((n, t) => n + t.seats.length, 0))}
          />
          <Stat label="Spent" value={`$${spend}`} />
        </View>
      </Card>

      <Text style={[type.section, styles.historyTitle]}>Booking history</Text>
      {tickets.map(t => (
        <Card key={t.id}>
          <View style={styles.cinemaRow}>
            <MoviePoster
              uri={t.movie.poster}
              title={t.movie.title}
              radius={d(16)}
              style={styles.historyPoster}
            />
            <View style={styles.flex}>
              <Text style={type.bodyStrong} numberOfLines={1}>
                {t.movie.title}
              </Text>
              <Text style={type.legend}>
                {t.date.full} · {t.time.label} · Row {t.row}
              </Text>
              <Text style={type.legend}>
                Seats {t.seats.map(s => s.number).join(', ')} · ${t.total}
              </Text>
            </View>
          </View>
        </Card>
      ))}
    </Shell>
  );
};

const Stat: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <View style={styles.stat}>
    <Text style={type.movieSubtitle}>{value}</Text>
    <Text style={type.legend}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  titleRow: {
    height: d(68),
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: d(12),
    marginBottom: d(24),
  },
  card: {
    marginHorizontal: layout.gutter,
    marginBottom: d(26),
    borderRadius: d(28),
    padding: d(30),
    overflow: 'hidden',
  },
  cinemaRow: { flexDirection: 'row', alignItems: 'center' },
  pin: { width: d(56) },
  flex: { flex: 1 },
  genreBlock: { marginBottom: d(34) },
  genreTitle: { marginHorizontal: layout.gutter, marginBottom: d(20) },
  genreRail: { paddingHorizontal: layout.gutter },
  genreCard: { marginRight: d(24) },
  genrePoster: { width: d(130), height: d(170) },
  profileHead: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: d(100),
    height: d(100),
    borderRadius: d(50),
    backgroundColor: colors.gradMid,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: d(26),
  },
  stats: { flexDirection: 'row', marginTop: d(30) },
  stat: { flex: 1 },
  historyTitle: { marginHorizontal: layout.gutter, marginBottom: d(20) },
  historyPoster: { width: d(80), height: d(104), marginRight: d(24) },
});
