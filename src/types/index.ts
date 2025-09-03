/**
 * TypeScript interfaces for QR User App
 * Defines the data structures used throughout the application
 */

// User profile data structure
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  position?: string;
  website?: string;
  bio?: string;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

// QR code data structure that gets encoded/decoded
export interface QRUserData {
  type: 'user_profile';
  version: string;
  data: UserProfile;
  timestamp: string;
}

// Navigation types for React Navigation
export type RootStackParamList = {
  Home: undefined;
  Profile: undefined;
  QRScanner: undefined;
  QRDisplay: undefined;
  UserViewer: { userData: QRUserData };
};

// Storage keys for AsyncStorage
export const STORAGE_KEYS = {
  USER_PROFILE: 'user_profile',
  SCANNED_USERS: 'scanned_users',
} as const;

// App constants
export const APP_CONSTANTS = {
  QR_VERSION: '1.0',
  MAX_SCANNED_USERS: 100,
} as const;
