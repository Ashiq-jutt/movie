import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from './src/navigation/RootNavigator';
import { BookingProvider } from './src/context/BookingContext';
import { colors } from './src/theme/colors';

const App = () => (
  <SafeAreaProvider>
    <View style={styles.root}>
      <StatusBar barStyle="light-content" />
      <BookingProvider>
        <RootNavigator />
      </BookingProvider>
    </View>
  </SafeAreaProvider>
);

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
});

export default App;
