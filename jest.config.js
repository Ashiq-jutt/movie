module.exports = {
  preset: '@react-native/jest-preset',
  setupFiles: ['<rootDir>/jest.setup.js'],
  /**
   * The navigation, SVG and safe-area packages ship untranspiled sources, so
   * they have to go through Babel rather than being skipped as node_modules.
   */
  transformIgnorePatterns: [
    'node_modules/(?!(?:@react-native|react-native|@react-navigation|react-native-svg|react-native-screens|react-native-safe-area-context)/)',
  ],
};
