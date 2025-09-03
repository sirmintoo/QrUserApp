/**
 * Storage Service for QR User App
 * Handles local data persistence using AsyncStorage
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile, QRUserData, STORAGE_KEYS } from '../types';

class StorageService {
  /**
   * Save user profile to local storage
   * @param profile - User profile data to save
   */
  async saveUserProfile(profile: UserProfile): Promise<void> {
    try {
      const profileData = JSON.stringify(profile);
      await AsyncStorage.setItem(STORAGE_KEYS.USER_PROFILE, profileData);
      console.log('User profile saved successfully');
    } catch (error) {
      console.error('Error saving user profile:', error);
      throw new Error('Failed to save user profile');
    }
  }

  /**
   * Get user profile from local storage
   * @returns User profile or null if not found
   */
  async getUserProfile(): Promise<UserProfile | null> {
    try {
      const profileData = await AsyncStorage.getItem(STORAGE_KEYS.USER_PROFILE);
      if (profileData) {
        return JSON.parse(profileData);
      }
      return null;
    } catch (error) {
      console.error('Error getting user profile:', error);
      throw new Error('Failed to get user profile');
    }
  }

  /**
   * Save scanned user data to local storage
   * @param userData - QR user data to save
   */
  async saveScannedUser(userData: QRUserData): Promise<void> {
    try {
      const existingUsers = await this.getScannedUsers();
      const updatedUsers = [userData, ...existingUsers].slice(0, 100); // Keep only last 100
      
      const usersData = JSON.stringify(updatedUsers);
      await AsyncStorage.setItem(STORAGE_KEYS.SCANNED_USERS, usersData);
      console.log('Scanned user saved successfully');
    } catch (error) {
      console.error('Error saving scanned user:', error);
      throw new Error('Failed to save scanned user');
    }
  }

  /**
   * Get all scanned users from local storage
   * @returns Array of scanned user data
   */
  async getScannedUsers(): Promise<QRUserData[]> {
    try {
      const usersData = await AsyncStorage.getItem(STORAGE_KEYS.SCANNED_USERS);
      if (usersData) {
        return JSON.parse(usersData);
      }
      return [];
    } catch (error) {
      console.error('Error getting scanned users:', error);
      throw new Error('Failed to get scanned users');
    }
  }

  /**
   * Clear all stored data
   */
  async clearAllData(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.USER_PROFILE,
        STORAGE_KEYS.SCANNED_USERS,
      ]);
      console.log('All data cleared successfully');
    } catch (error) {
      console.error('Error clearing data:', error);
      throw new Error('Failed to clear data');
    }
  }

  /**
   * Check if user profile exists
   * @returns boolean indicating if profile exists
   */
  async hasUserProfile(): Promise<boolean> {
    try {
      const profile = await this.getUserProfile();
      return profile !== null;
    } catch (error) {
      console.error('Error checking user profile:', error);
      return false;
    }
  }
}

// Export singleton instance
export const storageService = new StorageService();
export default storageService;
