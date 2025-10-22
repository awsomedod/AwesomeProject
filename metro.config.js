const { getDefaultConfig, mergeConfig } = require("@react-native/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = mergeConfig(getDefaultConfig(__dirname), {
  // Any custom Metro config options
});

module.exports = withNativeWind(config, { input: "./global.css" });
