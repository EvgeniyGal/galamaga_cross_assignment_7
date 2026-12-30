module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    // Плагін worklets має бути останнім: його потребує Reanimated / Drawer.
    'react-native-worklets/plugin',
  ],
};
