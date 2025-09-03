/**
 * App Navigator
 * Main navigation configuration for the QR User App
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { RootStackParamList } from '../types';

// Import screens
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import QRScannerScreen from '../screens/QRScannerScreen';
import QRDisplayScreen from '../screens/QRDisplayScreen';
import UserViewerScreen from '../screens/UserViewerScreen';

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#007bff',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: 'QR User App',
            headerShown: false, // Hide header for home screen as it has custom header
          }}
        />
        <Stack.Screen
          name="Profile"
          component={ProfileScreen}
          options={{
            title: 'User Profile',
            headerShown: false, // Hide header for profile screen as it has custom header
          }}
        />
        <Stack.Screen
          name="QRScanner"
          component={QRScannerScreen}
          options={{
            title: 'Scan QR Code',
            headerShown: false, // Hide header for scanner screen as it has custom overlay
          }}
        />
        <Stack.Screen
          name="QRDisplay"
          component={QRDisplayScreen}
          options={{
            title: 'My QR Code',
            headerShown: false, // Hide header for QR display screen as it has custom header
          }}
        />
        <Stack.Screen
          name="UserViewer"
          component={UserViewerScreen}
          options={{
            title: 'User Profile',
            headerShown: false, // Hide header for user viewer screen as it has custom header
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
