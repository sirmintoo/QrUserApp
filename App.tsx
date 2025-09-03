/**
 * QR User App
 * React Native app for sharing user profiles via QR codes
 * 
 * Features:
 * - Create and edit user profiles
 * - Generate QR codes containing profile data
 * - Scan QR codes to view other users' profiles
 * - Save scanned profiles locally
 * - Share profiles via QR codes
 *
 * @format
 */

import React from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar 
        barStyle={isDarkMode ? 'light-content' : 'dark-content'} 
        backgroundColor="#007bff"
      />
      <AppNavigator />
    </SafeAreaProvider>
  );
}

export default App;
