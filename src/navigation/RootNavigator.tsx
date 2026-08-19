import React from 'react';
import {
  DarkTheme,
  NavigationContainer,
  Theme,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  createBottomTabNavigator,
  type BottomTabBarProps,
} from '@react-navigation/bottom-tabs';
import { TabBar, TAB_BAR_HEIGHT } from '../components/TabBar';
import { ChooseMovieScreen } from '../screens/ChooseMovieScreen';
import { MovieDetailScreen } from '../screens/MovieDetailScreen';
import { ChooseSeatsScreen } from '../screens/ChooseSeatsScreen';
import { MobileTicketScreen } from '../screens/MobileTicketScreen';
import {
  CategoriesScreen,
  CinemasScreen,
  ProfileScreen,
} from '../screens/SecondaryScreens';
import { colors } from '../theme/colors';
import { fonts } from '../theme/typography';
import type { RootStackParamList, TabParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

const navTheme: Theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.bg,
    card: colors.bg,
    primary: colors.teal,
    text: colors.white,
    border: 'transparent',
  },
  fonts: {
    regular: { fontFamily: fonts.regular, fontWeight: '400' },
    medium: { fontFamily: fonts.medium, fontWeight: '500' },
    bold: { fontFamily: fonts.semiBold, fontWeight: '600' },
    heavy: { fontFamily: fonts.bold, fontWeight: '700' },
  },
};

const renderTabBar = (props: BottomTabBarProps) => <TabBar {...props} />;

const Tabs = () => (
  <Tab.Navigator
    tabBar={renderTabBar}
    screenOptions={{
      headerShown: false,
      /* The bar floats over the content, exactly as in the mockups. */
      tabBarStyle: { position: 'absolute', height: TAB_BAR_HEIGHT },
      sceneStyle: { backgroundColor: colors.bg },
      animation: 'shift',
    }}
  >
    <Tab.Screen name="Home" component={ChooseMovieScreen} />
    <Tab.Screen name="Cinemas" component={CinemasScreen} />
    <Tab.Screen name="Tickets" component={MobileTicketScreen} />
    <Tab.Screen name="Categories" component={CategoriesScreen} />
    <Tab.Screen name="Profile" component={ProfileScreen} />
  </Tab.Navigator>
);

export const RootNavigator = () => (
  <NavigationContainer theme={navTheme}>
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.bg },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="MainTabs" component={Tabs} />
      <Stack.Screen name="MovieDetail" component={MovieDetailScreen} />
      <Stack.Screen name="ChooseSeats" component={ChooseSeatsScreen} />
    </Stack.Navigator>
  </NavigationContainer>
);
