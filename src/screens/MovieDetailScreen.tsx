import React, { useMemo, useRef, useState } from 'react';
import {
  Animated,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Gradient } from '../components/Gradient';
import { CircleButton } from '../components/CircleButton';
import { DateChip, TimeChip } from '../components/Chip';
import { PressableScale } from '../components/PressableScale';
import { ArrowLeftIcon, DotsIcon } from '../icons';
import { DATES, TIMES } from '../data/showtimes';
import { findMovie } from '../data/movies';
import { useBooking } from '../context/BookingContext';
import { colors } from '../theme/colors';
import { d, layout, SCREEN_HEIGHT, SCREEN_WIDTH } from '../theme/metrics';
import { type } from '../theme/typography';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

/* Arc geometry from design/2.png: five columns, the middle one wider and
   raised, each flank stepping down by 31 design px. */
const GAP = d(31);
const CENTER_EXTRA = d(32);
const COL_W = Math.floor(
  (SCREEN_WIDTH - 2 * layout.gutter - 4 * GAP - CENTER_EXTRA) / 5,
);
const CENTER_W = COL_W + CENTER_EXTRA;
const DATE_H = d(124);
const DATE_H_CENTER = d(154);
const TIME_H = d(62);
const DATE_TIME_GAP = d(32);
const STEP = d(31);
const CENTER_INDEX = 2;

/** Trim to a word boundary so the inline "read more" lands like the mockup. */
const truncate = (text: string, max: number) => {
  if (text.length <= max) {
    return text;
  }
  const cut = text.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[.,;:]$/, '');
};

export const MovieDetailScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const route = useRoute<RouteProp<RootStackParamList, 'MovieDetail'>>();
  const insets = useSafeAreaInsets();
  const { date, time, setDate, setTime } = useBooking();

  const movie = useMemo(
    () => findMovie(route.params?.movieId ?? ''),
    [route.params?.movieId],
  );

  const [expanded, setExpanded] = useState(false);
  const [showMeta, setShowMeta] = useState(false);
  const [hint, setHint] = useState(false);
  const shake = useRef(new Animated.Value(0)).current;

  const nudge = () => {
    setHint(true);
    Animated.sequence([
      Animated.timing(shake, {
        toValue: 1,
        duration: 60,
        useNativeDriver: true,
      }),
      Animated.timing(shake, {
        toValue: -1,
        duration: 60,
        useNativeDriver: true,
      }),
      Animated.timing(shake, {
        toValue: 1,
        duration: 60,
        useNativeDriver: true,
      }),
      Animated.timing(shake, {
        toValue: 0,
        duration: 60,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const reserve = () => {
    if (!time) {
      nudge();
      return;
    }
    navigation.navigate('ChooseSeats');
  };

  const body = expanded ? movie.synopsis : truncate(movie.synopsis, 118);

  return (
    <View style={styles.root}>
      {/* Hero artwork bleeding out of the top of the screen. */}
      <View style={styles.hero}>
        <Image
          source={{ uri: movie.hero }}
          style={StyleSheet.absoluteFill}
          resizeMode="cover"
        />
        <Gradient
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          stops={[
            { offset: 0, color: colors.bg, opacity: 0.3 },
            { offset: 0.25, color: colors.bg, opacity: 0 },
            { offset: 0.5, color: colors.bg, opacity: 0.5 },
            { offset: 0.66, color: colors.bg, opacity: 0.93 },
            { offset: 0.76, color: colors.bg, opacity: 1 },
            { offset: 1, color: colors.bg, opacity: 1 },
          ]}
        />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          {
            paddingTop: insets.top + d(9),
            paddingBottom: d(53) + insets.bottom,
          },
        ]}
      >
        <View style={styles.headerRow}>
          <CircleButton
            onPress={() => navigation.goBack()}
            accessibilityLabel="Go back"
          >
            <ArrowLeftIcon size={d(34)} />
          </CircleButton>
          <CircleButton
            onPress={() => setShowMeta(true)}
            accessibilityLabel="More about this film"
          >
            <DotsIcon size={d(30)} />
          </CircleButton>
        </View>

        <View style={styles.spacer} />

        <Text style={[type.movieTitle, styles.center]}>{movie.title}</Text>
        {movie.subtitle ? (
          <Text style={[type.movieSubtitle, styles.center]}>
            {movie.subtitle}
          </Text>
        ) : null}

        <Text style={[type.body, styles.synopsis]}>
          {body}
          {movie.synopsis.length > 118 ? (
            <Text
              style={type.bodyStrong}
              onPress={() => setExpanded(v => !v)}
              suppressHighlighting
            >
              {expanded ? ' read less' : '... read more'}
            </Text>
          ) : null}
        </Text>

        <Text style={[type.sectionSmall, styles.center, styles.selectLabel]}>
          Select date and time
        </Text>

        <Animated.View
          style={[
            styles.arc,
            {
              transform: [
                {
                  translateX: shake.interpolate({
                    inputRange: [-1, 1],
                    outputRange: [-d(12), d(12)],
                  }),
                },
              ],
            },
          ]}
        >
          {DATES.map((option, i) => {
            const isCenter = i === CENTER_INDEX;
            const width = isCenter ? CENTER_W : COL_W;
            const step = Math.abs(i - CENTER_INDEX);
            return (
              <View
                key={option.id}
                style={{
                  width,
                  marginRight: i < DATES.length - 1 ? GAP : 0,
                  marginTop:
                    step * STEP + (isCenter ? 0 : DATE_H_CENTER - DATE_H),
                }}
              >
                <DateChip
                  weekday={option.weekday}
                  day={option.day}
                  selected={date.id === option.id}
                  onPress={() => setDate(option)}
                  width={width}
                  height={isCenter ? DATE_H_CENTER : DATE_H}
                />
                <View style={{ height: DATE_TIME_GAP }} />
                <TimeChip
                  label={TIMES[i].label}
                  selected={time?.id === TIMES[i].id}
                  onPress={() => {
                    setTime(TIMES[i]);
                    setHint(false);
                  }}
                  width={width}
                  height={TIME_H}
                />
              </View>
            );
          })}
        </Animated.View>

        {hint && !time ? (
          <Text style={[type.legend, styles.hint]}>
            Pick a showtime to continue
          </Text>
        ) : null}

        <PressableScale
          onPress={reserve}
          to={0.97}
          accessibilityRole="button"
          accessibilityLabel="Reservation"
          style={styles.cta}
        >
          <Gradient
            colors={[colors.gradStart, colors.gradMid, colors.gradEnd]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
          <Text style={type.button}>Reservation</Text>
        </PressableScale>
      </ScrollView>

      <Modal
        visible={showMeta}
        transparent
        animationType="fade"
        onRequestClose={() => setShowMeta(false)}
      >
        <Pressable style={styles.modalRoot} onPress={() => setShowMeta(false)}>
          <View style={styles.sheet}>
            <Gradient
              colors={[colors.chipTop, colors.bg]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            />
            <Text style={[type.sectionSmall, styles.sheetTitle]}>
              {movie.title}
            </Text>
            <Text style={type.body}>
              {movie.rating} ★ · {movie.runtime} · {movie.genres.join(', ')}
            </Text>
            <Text style={[type.body, styles.sheetBody]}>{movie.synopsis}</Text>
            <Text style={[type.bodyStrong, styles.sheetClose]}>Close</Text>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  hero: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: SCREEN_HEIGHT * 0.74,
    backgroundColor: colors.bgHomeMid,
  },
  scroll: {
    flexGrow: 1,
    minHeight: SCREEN_HEIGHT,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: layout.gutter,
  },
  spacer: { flex: 1, minHeight: d(120) },
  center: { textAlign: 'center' },
  synopsis: {
    marginTop: d(52),
    paddingHorizontal: d(48),
  },
  selectLabel: { marginTop: d(41) },
  arc: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: layout.gutter,
    marginTop: d(47),
  },
  hint: {
    textAlign: 'center',
    marginTop: d(14),
    color: colors.neonPink,
  },
  cta: {
    height: d(93),
    marginTop: d(31),
    marginHorizontal: layout.gutter,
    borderRadius: d(30),
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.gradStart,
    shadowOpacity: 0.45,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 10,
  },
  modalRoot: {
    flex: 1,
    backgroundColor: 'rgba(8,4,20,0.72)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: d(40),
  },
  sheet: {
    width: '100%',
    borderRadius: d(34),
    padding: d(40),
    overflow: 'hidden',
  },
  sheetTitle: { marginBottom: d(10) },
  sheetBody: { marginTop: d(20) },
  sheetClose: {
    marginTop: d(28),
    color: colors.teal,
    textAlign: 'right',
  },
});
