/* eslint-env node */
/**
 * Loads `.env` at config time so EXPO_PUBLIC_* is available in extra → expo-constants.
 * EXPO_PUBLIC_API_KEY is sent on every request; EXPO_PUBLIC_API_BASE_URL overrides the default URL.
 */
require('dotenv').config();

const appJson = require('./app.json');

module.exports = {
  expo: {
    ...appJson.expo,
    ios: {
      ...appJson.expo.ios,
      bundleIdentifier: 'com.bankkiosk.app',
    },
    android: {
      ...appJson.expo.android,
      package: 'com.bankkiosk.app',
      versionCode: 1,
    },
    extra: {
      ...(appJson.expo.extra ?? {}),
      apiKey: process.env.EXPO_PUBLIC_API_KEY ?? '',
      apiBaseUrl: process.env.EXPO_PUBLIC_API_BASE_URL ?? '',
    },
  },
};
