import React, { useState } from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScreenBackground } from '../components/ScreenBackground';
import { Header } from '../components/Header';
import { CircleButton } from '../components/CircleButton';
import {
  TicketCard,
  TICKET_ASPECT,
  TICKET_HEIGHT,
  TICKET_WIDTH,
} from '../components/TicketCard';
import { TicketBackPlate } from '../components/TicketBackPlate';
import { TAB_BAR_HEIGHT } from '../components/TabBar';
import { DotsIcon } from '../icons';
import { useBooking } from '../context/BookingContext';
import { d, SCREEN_HEIGHT, SCREEN_WIDTH } from '../theme/metrics';
import { type } from '../theme/typography';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export const MobileTicketScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const insets = useSafeAreaInsets();
  const { tickets } = useBooking();
  const [page, setPage] = useState(0);

  /* Everything except the card is fixed height, so give the card whatever is
     left over and never let it run under the tab bar. */
  const chrome =
    insets.top +
    insets.bottom +
    d(68) + // header
    d(35) +
    d(40) * 3 + // blurb
    d(44) + // gap above the carousel
    d(53) +
    d(10) + // pager dots
    TAB_BAR_HEIGHT +
    d(24);
  const cardWidth = Math.min(
    TICKET_WIDTH,
    (SCREEN_HEIGHT - chrome) * TICKET_ASPECT,
  );
  const cardScale = cardWidth / TICKET_WIDTH;

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const next = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
    if (next !== page) {
      setPage(next);
    }
  };

  return (
    <ScreenBackground variant="ticket">
      <View style={{ paddingTop: insets.top }}>
        <Header
          title="Mobile Ticket"
          tone="dark"
          onBack={() =>
            navigation.canGoBack()
              ? navigation.goBack()
              : navigation.navigate('MainTabs', { screen: 'Home' })
          }
          right={
            <CircleButton tone="dark" accessibilityLabel="Ticket options">
              <DotsIcon size={d(30)} />
            </CircleButton>
          }
        />
      </View>

      <Text style={[type.blurb, styles.blurb]}>
        Once you buy a movie ticket simply scan the barcode to acces to your
        movie.
      </Text>

      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        style={[styles.carousel, { height: TICKET_HEIGHT * cardScale }]}
      >
        {tickets.map(ticket => (
          <View key={ticket.id} style={styles.page}>
            <TicketBackPlate uri={ticket.movie.hero} scale={cardScale} />
            <TicketCard ticket={ticket} width={cardWidth} />
          </View>
        ))}
      </ScrollView>

      <View style={styles.spacer} />

      <View
        style={[
          styles.dots,
          { marginBottom: TAB_BAR_HEIGHT + insets.bottom + d(52) },
        ]}
      >
        {tickets.map((ticket, i) => (
          <View
            key={ticket.id}
            style={[styles.dot, i === page ? styles.dotOn : styles.dotOff]}
          />
        ))}
      </View>
    </ScreenBackground>
  );
};

const styles = StyleSheet.create({
  blurb: {
    marginTop: d(35),
    marginHorizontal: d(85),
    textAlign: 'center',
  },
  carousel: {
    marginTop: d(44),
    flexGrow: 0,
  },
  page: {
    width: SCREEN_WIDTH,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  spacer: { flex: 1 },
  dots: {
    flexDirection: 'row',
    alignSelf: 'center',
  },
  dot: {
    width: d(10),
    height: d(10),
    borderRadius: d(5),
    marginHorizontal: d(6),
  },
  dotOn: { backgroundColor: 'rgba(255,255,255,0.85)' },
  dotOff: { backgroundColor: 'rgba(255,255,255,0.28)' },
});
