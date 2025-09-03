/**
 * App Constants
 * Centralized constants for the QR User App
 */

// App Information
export const APP_INFO = {
  NAME: 'QR User App',
  VERSION: '1.0.0',
  DESCRIPTION: 'Share your profile with QR codes',
} as const;

// Colors
export const COLORS = {
  PRIMARY: '#007bff',
  SECONDARY: '#6c757d',
  SUCCESS: '#28a745',
  DANGER: '#dc3545',
  WARNING: '#ffc107',
  INFO: '#17a2b8',
  LIGHT: '#f8f9fa',
  DARK: '#343a40',
  WHITE: '#ffffff',
  BLACK: '#000000',
  GRAY: '#6c757d',
  LIGHT_GRAY: '#f5f5f5',
  BORDER: '#ddd',
  TEXT_PRIMARY: '#333333',
  TEXT_SECONDARY: '#666666',
  TEXT_MUTED: '#999999',
} as const;

// Font Sizes
export const FONT_SIZES = {
  XS: 12,
  SM: 14,
  MD: 16,
  LG: 18,
  XL: 20,
  XXL: 24,
  XXXL: 28,
  TITLE: 32,
} as const;

// Spacing
export const SPACING = {
  XS: 4,
  SM: 8,
  MD: 12,
  LG: 16,
  XL: 20,
  XXL: 24,
  XXXL: 32,
} as const;

// Border Radius
export const BORDER_RADIUS = {
  SM: 4,
  MD: 8,
  LG: 12,
  XL: 16,
  ROUND: 25,
  CIRCLE: 50,
} as const;

// QR Code Settings
export const QR_SETTINGS = {
  SIZE: 250,
  COLOR: '#000000',
  BACKGROUND_COLOR: '#ffffff',
  LOGO_SIZE: 30,
  LOGO_MARGIN: 2,
  LOGO_BORDER_RADIUS: 15,
  QUIET_ZONE: 10,
} as const;

// Storage Limits
export const STORAGE_LIMITS = {
  MAX_SCANNED_USERS: 100,
  MAX_PROFILE_BIO_LENGTH: 500,
  MAX_NAME_LENGTH: 100,
  MAX_EMAIL_LENGTH: 255,
  MAX_PHONE_LENGTH: 20,
  MAX_COMPANY_LENGTH: 100,
  MAX_POSITION_LENGTH: 100,
  MAX_WEBSITE_LENGTH: 255,
} as const;

// Validation Patterns
export const VALIDATION_PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^[\+]?[1-9][\d]{0,15}$/,
  WEBSITE: /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/,
} as const;

// Error Messages
export const ERROR_MESSAGES = {
  REQUIRED_FIELD: 'This field is required',
  INVALID_EMAIL: 'Please enter a valid email address',
  INVALID_PHONE: 'Please enter a valid phone number',
  INVALID_WEBSITE: 'Please enter a valid website URL',
  PROFILE_SAVE_ERROR: 'Failed to save profile',
  PROFILE_LOAD_ERROR: 'Failed to load profile',
  QR_SCAN_ERROR: 'Failed to scan QR code',
  QR_GENERATE_ERROR: 'Failed to generate QR code',
  PERMISSION_DENIED: 'Camera permission is required',
  NETWORK_ERROR: 'Network connection error',
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
  PROFILE_SAVED: 'Profile saved successfully!',
  USER_SAVED: 'User profile saved to your contacts!',
  QR_SHARED: 'QR code shared successfully!',
  DATA_CLEARED: 'All data has been cleared.',
} as const;

// Animation Durations
export const ANIMATION_DURATION = {
  FAST: 200,
  NORMAL: 300,
  SLOW: 500,
} as const;

// Screen Dimensions
export const SCREEN_DIMENSIONS = {
  QR_SCANNER_SIZE: 250,
  AVATAR_SIZE: 60,
  AVATAR_SIZE_LARGE: 80,
} as const;
