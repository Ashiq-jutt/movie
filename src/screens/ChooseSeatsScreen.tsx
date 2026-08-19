import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScreenBackground } from '../components/ScreenBackground';
import { Header } from '../components/Header';
import { CircleButton } from '../components/CircleButton';
import { ScreenArc } from '../components/ScreenArc';
import { Seat, SEAT_HEIGHT, SEAT_WIDTH } from '../components/Seat';
import { Gradient } from '../components/Gradient';
import { NeonBorder } from '../components/NeonBorder';
import { PressableScale } from '../components/PressableScale';
import { CalendarIcon, CartIcon, TicketIcon } from '../icons';
import {
  COL_PITCH,
  GRID_LEFT,
  ROW_TOPS,
  SEAT_H,
  SEAT_MAP,
} from '../data/seats';
import { useBooking } from '../context/BookingContext';
import { colors } from '../theme/colors';
import { d, dRaw, layout } from '../theme/metrics';
import { type } from '../theme/typography';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const GRID_TOP = ROW_TOPS[0];
const GRID_HEIGHT = d(ROW_TOPS[ROW_TOPS.length - 1] + SEAT_H - GRID_TOP);
const BUY_SIZE = d(158);
const PANEL_ROW = d(56);
const PANEL_ROW_GAP = d(28);
const PANEL_PAD_TOP = d(56);
/** The Buy puck is centred on the middle panel row, as in the mockup. */
const BUY_CENTER_Y = PANEL_PAD_TOP + PANEL_ROW + PANEL_ROW_GAP + PANEL_ROW / 2;

const LEGEND = [
  { label: 'Available', color: colors.seatAvailable },
  { label: 'Reserved', color: colors.seatReserved },
  { label: 'Selected', color: colors.seatSelected },
];

export const ChooseSeatsScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const insets = useSafeAreaInsets();
  const {
    date,
    clock,
    seatIds,
    seats,
    total,
    section,
    seatSummary,
    toggleSeat,
    confirmPurchase,
  } = useBooking();

  const selected = useMemo(() => new Set(seatIds), [seatIds]);

  const buy = () => {
    if (!seats.length) {
      return;
    }
    confirmPurchase();
    navigation.navigate('MainTabs', { screen: 'Tickets' });
  };

  return (
    <ScreenBackground variant="flat">
      <View style={[styles.top, { paddingTop: insets.top }]}>
        <Header
          title="Choose Seats"
          tone="dark"
          onBack={() => navigation.goBack()}
          right={
            <CircleButton tone="dark" accessibilityLabel="Change date">
              <CalendarIcon size={d(34)} holeColor="#221A3C" />
            </CircleButton>
          }
        />

        <ScreenArc style={styles.arc} />

        <View style={styles.flexSpacer} />

        <View style={[styles.grid, { height: GRID_HEIGHT }]}>
          {SEAT_MAP.map((row, rowIndex) =>
            row.map(seat => {
              const state = seat.reserved
                ? 'reserved'
                : selected.has(seat.id)
                ? 'selected'
                : 'available';
              return (
                <View
                  key={seat.id}
                  style={[
                    styles.seatSlot,
                    {
                      left: dRaw(
                        GRID_LEFT + (seat.col + seat.offset) * COL_PITCH,
                      ),
                      top: d(ROW_TOPS[rowIndex] - GRID_TOP),
                      width: SEAT_WIDTH,
                      height: SEAT_HEIGHT,
                    },
                  ]}
                >
                  <Seat
                    state={state}
                    onPress={() => toggleSeat(seat.id)}
                    label={`Row ${seat.row + 1}, seat ${seat.number}, ${state}`}
                  />
                </View>
              );
            }),
          )}
        </View>

        <View style={styles.flexSpacerLarge} />

        <View style={styles.legend}>
          {LEGEND.map(item => (
            <View key={item.label} style={styles.legendItem}>
              <View
                style={[styles.legendDot, { backgroundColor: item.color }]}
              />
              <Text style={type.legend}>{item.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.legendGap} />
      </View>

      <View style={[styles.panel, { paddingBottom: insets.bottom }]}>
        <View style={styles.panelClip}>
          <Gradient
            colors={[colors.panelTopLeft, colors.panelBottomLeft]}
            start={{ x: 0.1, y: 0 }}
            end={{ x: 0.35, y: 1 }}
          />
          <Gradient
            radial
            start={{ x: 0.55, y: 1.02 }}
            radius={0.62}
            stops={[
              { offset: 0, color: colors.panelBottomMid, opacity: 0.95 },
              { offset: 1, color: colors.panelBottomMid, opacity: 0 },
            ]}
          />
          <Gradient
            radial
            start={{ x: 1.02, y: 0.98 }}
            radius={0.55}
            stops={[
              { offset: 0, color: colors.panelBottomRight, opacity: 0.85 },
              { offset: 1, color: colors.panelBottomRight, opacity: 0 },
            ]}
          />
          <Gradient
            radial
            start={{ x: 1, y: 0 }}
            radius={0.6}
            stops={[
              { offset: 0, color: colors.panelTopRight, opacity: 0.9 },
              { offset: 1, color: colors.panelTopRight, opacity: 0 },
            ]}
          />
        </View>

        <PanelRow icon={<CalendarIcon size={d(38)} holeColor="#5A2E93" />}>
          {date.full} , 2022 <Text style={styles.dotSep}>•</Text> {clock}
        </PanelRow>
        <PanelRow icon={<TicketIcon size={d(38)} />}>
          {section} Section <Text style={styles.dotSep}>•</Text> Seat{' '}
          {seatSummary}
        </PanelRow>
        <PanelRow icon={<CartIcon size={d(38)} holeColor="#7A3E9E" />}>
          Total: ${total}
        </PanelRow>

        <PressableScale
          onPress={buy}
          to={0.94}
          accessibilityRole="button"
          accessibilityLabel={`Buy ${seats.length} seats for $${total}`}
          style={[
            styles.buy,
            { top: BUY_CENTER_Y - BUY_SIZE / 2 },
            !seats.length && styles.buyDisabled,
          ]}
        >
          <View style={styles.buyFill} />
          <NeonBorder
            circle
            width={d(4)}
            start={{ x: 0.15, y: 0.05 }}
            end={{ x: 0.9, y: 0.95 }}
          />
          <Text style={type.panelRow}>Buy</Text>
        </PressableScale>
      </View>
    </ScreenBackground>
  );
};

const PanelRow: React.FC<{
  icon: React.ReactNode;
  children: React.ReactNode;
}> = ({ icon, children }) => (
  <View style={styles.panelRow}>
    <View style={styles.panelIcon}>{icon}</View>
    <Text style={type.panelRow} numberOfLines={1}>
      {children}
    </Text>
  </View>
);

const styles = StyleSheet.create({
  top: { flex: 1 },
  arc: { marginTop: d(25) },
  flexSpacer: { flex: 1 },
  flexSpacerLarge: { flex: 1.3 },
  grid: { width: '100%' },
  seatSlot: { position: 'absolute' },
  legend: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: d(62),
  },
  legendItem: { flexDirection: 'row', alignItems: 'center' },
  legendDot: {
    width: d(16),
    height: d(16),
    borderRadius: d(8),
    marginRight: d(26),
  },
  legendGap: { height: d(98) },
  panel: {
    borderTopLeftRadius: d(52),
    borderTopRightRadius: d(52),
    paddingTop: PANEL_PAD_TOP,
  },
  panelClip: {
    ...StyleSheet.absoluteFill,
    borderTopLeftRadius: d(52),
    borderTopRightRadius: d(52),
    overflow: 'hidden',
  },
  panelRow: {
    height: PANEL_ROW,
    marginBottom: PANEL_ROW_GAP,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: layout.gutter + d(9),
    paddingRight: BUY_SIZE,
  },
  panelIcon: {
    width: d(52),
    alignItems: 'flex-start',
    justifyContent: 'center',
    marginRight: d(18),
  },
  dotSep: { color: colors.white },
  buy: {
    position: 'absolute',
    right: 0,
    width: BUY_SIZE,
    height: BUY_SIZE,
    borderRadius: BUY_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0C0722',
    shadowOpacity: 0.6,
    shadowRadius: 18,
    shadowOffset: { width: -4, height: 8 },
    elevation: 12,
  },
  buyDisabled: { opacity: 0.45 },
  buyFill: {
    ...StyleSheet.absoluteFill,
    borderRadius: BUY_SIZE / 2,
    backgroundColor: 'rgba(37,33,74,0.94)',
  },
});
