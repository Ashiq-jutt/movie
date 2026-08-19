import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Gradient } from './Gradient';
import { NeonBorder } from './NeonBorder';
import { colors } from '../theme/colors';
import { d, SCREEN_WIDTH } from '../theme/metrics';
import {
  GridIcon,
  HomeIcon,
  IconProps,
  PersonIcon,
  PinIcon,
  TicketIcon,
} from '../icons';

/** 87 design px of chrome above the home indicator. */
export const TAB_BAR_HEIGHT = d(87);
const PUCK_SIZE = d(130);
/** Centre of the raised puck, measured down from the bar's top edge. */
const PUCK_CENTER_Y = d(38);
/** How far the puck pokes out above the bar. */
const PUCK_OVERHANG = PUCK_SIZE / 2 - PUCK_CENTER_Y;
const ICON_SIZE = d(36);
const ICON_CENTER_Y = TAB_BAR_HEIGHT / 2;
const ROW_PAD = d(15);
/** The mockup keeps ~19 design px of breathing room beside the puck, so on the
    outer tabs it slides inward rather than running off the screen edge. */
const PUCK_EDGE_INSET = d(19);

const puckShift = (index: number, count: number) => {
  const itemWidth = (SCREEN_WIDTH - ROW_PAD * 2) / count;
  const center = ROW_PAD + itemWidth * (index + 0.5);
  const min = PUCK_SIZE / 2 + PUCK_EDGE_INSET;
  const max = SCREEN_WIDTH - PUCK_SIZE / 2 - PUCK_EDGE_INSET;
  return Math.min(Math.max(center, min), max) - center;
};

const ICONS: Record<string, React.FC<IconProps>> = {
  Home: HomeIcon,
  Cinemas: PinIcon,
  Tickets: TicketIcon,
  Categories: GridIcon,
  Profile: PersonIcon,
};

export const TabBar: React.FC<BottomTabBarProps> = ({
  state,
  descriptors,
  navigation,
}) => {
  const insets = useSafeAreaInsets();
  const barHeight = TAB_BAR_HEIGHT + insets.bottom;

  return (
    <View
      style={[styles.root, { height: barHeight + PUCK_OVERHANG }]}
      pointerEvents="box-none"
    >
      {/* Painted bar. Clipped so the gradient stops at the top edge. */}
      <View style={[styles.barClip, { height: barHeight }]}>
        <Gradient
          colors={[colors.tabStart, colors.tabMid, colors.tabEnd]}
          start={{ x: 0, y: 0.15 }}
          end={{ x: 1, y: 0.9 }}
        />
      </View>

      <View style={[styles.row, { height: TAB_BAR_HEIGHT }]}>
        {state.routes.map((route, index) => {
          const focused = state.index === index;
          const shift = focused ? puckShift(index, state.routes.length) : 0;
          const Icon = ICONS[route.name] ?? HomeIcon;
          const { options } = descriptors[route.key];

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!focused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              onLongPress={() =>
                navigation.emit({ type: 'tabLongPress', target: route.key })
              }
              accessibilityRole="button"
              accessibilityState={{ selected: focused }}
              accessibilityLabel={
                options.tabBarAccessibilityLabel ?? route.name
              }
              style={styles.item}
            >
              {focused && (
                <View
                  style={[styles.puck, { transform: [{ translateX: shift }] }]}
                  pointerEvents="none"
                >
                  <View style={styles.puckFill} />
                  <NeonBorder
                    circle
                    width={d(4)}
                    start={{ x: 0.05, y: 0.12 }}
                    end={{ x: 0.92, y: 1 }}
                  />
                </View>
              )}
              <View
                style={[
                  styles.iconSlot,
                  {
                    top:
                      (focused ? PUCK_CENTER_Y : ICON_CENTER_Y) - ICON_SIZE / 2,
                    transform: [{ translateX: shift }],
                  },
                ]}
              >
                <Icon size={ICON_SIZE} color={colors.white} />
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'visible',
  },
  barClip: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  row: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: PUCK_OVERHANG,
    flexDirection: 'row',
    paddingHorizontal: ROW_PAD,
  },
  item: {
    flex: 1,
    alignItems: 'center',
  },
  iconSlot: {
    position: 'absolute',
    width: ICON_SIZE,
    height: ICON_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  puck: {
    position: 'absolute',
    width: PUCK_SIZE,
    height: PUCK_SIZE,
    borderRadius: PUCK_SIZE / 2,
    top: PUCK_CENTER_Y - PUCK_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#170C33',
    shadowOpacity: 0.55,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 12,
  },
  puckFill: {
    ...StyleSheet.absoluteFill,
    borderRadius: PUCK_SIZE / 2,
    backgroundColor: 'rgba(118,93,166,0.85)',
  },
});
