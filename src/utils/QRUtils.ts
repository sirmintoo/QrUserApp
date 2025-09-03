/**
 * QR Code Utilities for QR User App
 * Handles QR code generation, validation, and data processing
 */

import { QRUserData, UserProfile, APP_CONSTANTS } from '../types';

/**
 * Generate QR user data from user profile
 * @param profile - User profile to encode
 * @returns QR user data object
 */
export const generateQRUserData = (profile: UserProfile): QRUserData => {
  return {
    type: 'user_profile',
    version: APP_CONSTANTS.QR_VERSION,
    data: profile,
    timestamp: new Date().toISOString(),
  };
};

/**
 * Validate QR code data structure
 * @param data - Raw data from QR code
 * @returns boolean indicating if data is valid
 */
export const validateQRData = (data: any): data is QRUserData => {
  try {
    // Check if data is an object
    if (typeof data !== 'object' || data === null) {
      return false;
    }

    // Check required fields
    if (data.type !== 'user_profile') {
      return false;
    }

    if (typeof data.version !== 'string') {
      return false;
    }

    if (typeof data.timestamp !== 'string') {
      return false;
    }

    // Check if data field exists and has required user profile fields
    if (!data.data || typeof data.data !== 'object') {
      return false;
    }

    const userData = data.data;
    const requiredFields = ['id', 'name', 'email', 'phone', 'createdAt', 'updatedAt'];
    
    for (const field of requiredFields) {
      if (typeof userData[field] !== 'string') {
        return false;
      }
    }

    return true;
  } catch (error) {
    console.error('Error validating QR data:', error);
    return false;
  }
};

/**
 * Parse QR code string data
 * @param qrString - Raw string from QR code
 * @returns Parsed QR user data or null if invalid
 */
export const parseQRData = (qrString: string): QRUserData | null => {
  try {
    const parsedData = JSON.parse(qrString);
    
    if (validateQRData(parsedData)) {
      return parsedData;
    }
    
    return null;
  } catch (error) {
    console.error('Error parsing QR data:', error);
    return null;
  }
};

/**
 * Generate unique user ID
 * @returns Unique string ID
 */
export const generateUserId = (): string => {
  return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Format user data for display
 * @param userData - QR user data
 * @returns Formatted string for display
 */
export const formatUserDataForDisplay = (userData: QRUserData): string => {
  const { data } = userData;
  return `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}${
    data.company ? `\nCompany: ${data.company}` : ''
  }${data.position ? `\nPosition: ${data.position}` : ''}${
    data.website ? `\nWebsite: ${data.website}` : ''
  }${data.bio ? `\nBio: ${data.bio}` : ''}`;
};
