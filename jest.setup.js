/**
 * react-native-safe-area-context needs a mocked provider under the test
 * renderer; without it useSafeAreaInsets() throws for lack of a native view.
 */
jest.mock('react-native-safe-area-context', () => {
  const inset = { top: 0, right: 0, bottom: 0, left: 0 };
  const React = require('react');
  return {
    SafeAreaProvider: ({ children }) => children,
    SafeAreaView: ({ children }) => children,
    SafeAreaInsetsContext: React.createContext(inset),
    useSafeAreaInsets: () => inset,
    useSafeAreaFrame: () => ({ x: 0, y: 0, width: 393, height: 852 }),
    initialWindowMetrics: { insets: inset, frame: { x: 0, y: 0, width: 393, height: 852 } },
  };
});
