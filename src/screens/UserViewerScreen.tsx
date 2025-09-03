/**
 * User Viewer Screen
 * Displays scanned user profile data
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  Share,
} from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList, QRUserData } from '../types';
import { storageService } from '../services/StorageService';
import { formatUserDataForDisplay } from '../utils/QRUtils';

type UserViewerScreenRouteProp = RouteProp<RootStackParamList, 'UserViewer'>;
type UserViewerScreenNavigationProp = StackNavigationProp<RootStackParamList, 'UserViewer'>;

interface UserViewerScreenProps {
  route: UserViewerScreenRouteProp;
  navigation: UserViewerScreenNavigationProp;
}

const UserViewerScreen: React.FC<UserViewerScreenProps> = ({ route, navigation }) => {
  const { userData } = route.params;
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    checkIfUserExists();
  }, []);

  /**
   * Check if this user data is already saved
   */
  const checkIfUserExists = async () => {
    try {
      const scannedUsers = await storageService.getScannedUsers();
      const exists = scannedUsers.some(
        (user) => user.data.id === userData.data.id
      );
      setIsSaved(exists);
    } catch (error) {
      console.error('Error checking user existence:', error);
    }
  };

  /**
   * Save user data to local storage
   */
  const saveUserData = async () => {
    try {
      await storageService.saveScannedUser(userData);
      setIsSaved(true);
      Alert.alert('Success', 'User profile saved to your contacts!');
    } catch (error) {
      console.error('Error saving user data:', error);
      Alert.alert('Error', 'Failed to save user profile');
    }
  };

  /**
   * Share user profile
   */
  const shareProfile = async () => {
    try {
      const shareData = {
        message: formatUserDataForDisplay(userData),
        title: `${userData.data.name}'s Profile`,
      };

      await Share.share(shareData);
    } catch (error) {
      console.error('Error sharing profile:', error);
      Alert.alert('Error', 'Failed to share profile');
    }
  };

  /**
   * Format date for display
   * @param dateString - ISO date string
   * @returns Formatted date string
   */
  const formatDate = (dateString: string): string => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch (error) {
      return 'Unknown date';
    }
  };

  /**
   * Open phone dialer
   */
  const callUser = () => {
    // Note: You would need to install react-native-communications for this
    Alert.alert(
      'Call User',
      `Would you like to call ${userData.data.name} at ${userData.data.phone}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call', onPress: () => console.log('Calling...') },
      ]
    );
  };

  /**
   * Open email client
   */
  const emailUser = () => {
    // Note: You would need to install react-native-communications for this
    Alert.alert(
      'Email User',
      `Would you like to email ${userData.data.name} at ${userData.data.email}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Email', onPress: () => console.log('Emailing...') },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>User Profile</Text>
        <Text style={styles.subtitle}>Scanned from QR code</Text>
      </View>

      <View style={styles.profileCard}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {userData.data.name.charAt(0).toUpperCase()}
            </Text>
          </View>
        </View>

        <View style={styles.profileInfo}>
          <Text style={styles.name}>{userData.data.name}</Text>
          
          {userData.data.company && userData.data.position && (
            <Text style={styles.title}>
              {userData.data.position} at {userData.data.company}
            </Text>
          )}

          <View style={styles.contactInfo}>
            <View style={styles.contactItem}>
              <Text style={styles.contactLabel}>Email:</Text>
              <TouchableOpacity onPress={emailUser}>
                <Text style={styles.contactValue}>{userData.data.email}</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.contactItem}>
              <Text style={styles.contactLabel}>Phone:</Text>
              <TouchableOpacity onPress={callUser}>
                <Text style={styles.contactValue}>{userData.data.phone}</Text>
              </TouchableOpacity>
            </View>

            {userData.data.website && (
              <View style={styles.contactItem}>
                <Text style={styles.contactLabel}>Website:</Text>
                <Text style={styles.contactValue}>{userData.data.website}</Text>
              </View>
            )}
          </View>

          {userData.data.bio && (
            <View style={styles.bioSection}>
              <Text style={styles.bioLabel}>About:</Text>
              <Text style={styles.bioText}>{userData.data.bio}</Text>
            </View>
          )}

          <View style={styles.metaInfo}>
            <Text style={styles.metaLabel}>Profile Created:</Text>
            <Text style={styles.metaValue}>
              {formatDate(userData.data.createdAt)}
            </Text>
          </View>

          <View style={styles.metaInfo}>
            <Text style={styles.metaLabel}>Last Updated:</Text>
            <Text style={styles.metaValue}>
              {formatDate(userData.data.updatedAt)}
            </Text>
          </View>

          <View style={styles.metaInfo}>
            <Text style={styles.metaLabel}>QR Scanned:</Text>
            <Text style={styles.metaValue}>
              {formatDate(userData.timestamp)}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.actionButtons}>
        {!isSaved && (
          <TouchableOpacity style={styles.saveButton} onPress={saveUserData}>
            <Text style={styles.saveButtonText}>Save to Contacts</Text>
          </TouchableOpacity>
        )}

        {isSaved && (
          <View style={styles.savedIndicator}>
            <Text style={styles.savedText}>✓ Saved to Contacts</Text>
          </View>
        )}

        <TouchableOpacity style={styles.shareButton} onPress={shareProfile}>
          <Text style={styles.shareButtonText}>Share Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>Back to Scanner</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#007bff',
    padding: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#e6f3ff',
  },
  profileCard: {
    backgroundColor: '#fff',
    margin: 20,
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#007bff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  profileInfo: {
    alignItems: 'center',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  title: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
  },
  contactInfo: {
    width: '100%',
    marginBottom: 20,
  },
  contactItem: {
    flexDirection: 'row',
    marginBottom: 10,
    alignItems: 'center',
  },
  contactLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    width: 80,
  },
  contactValue: {
    fontSize: 16,
    color: '#007bff',
    flex: 1,
  },
  bioSection: {
    width: '100%',
    marginBottom: 20,
  },
  bioLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    marginBottom: 5,
  },
  bioText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
  },
  metaInfo: {
    flexDirection: 'row',
    marginBottom: 5,
    width: '100%',
  },
  metaLabel: {
    fontSize: 14,
    color: '#999',
    width: 120,
  },
  metaValue: {
    fontSize: 14,
    color: '#666',
    flex: 1,
  },
  actionButtons: {
    padding: 20,
    paddingBottom: 40,
  },
  saveButton: {
    backgroundColor: '#28a745',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  savedIndicator: {
    backgroundColor: '#d4edda',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#c3e6cb',
  },
  savedText: {
    color: '#155724',
    fontSize: 16,
    fontWeight: 'bold',
  },
  shareButton: {
    backgroundColor: '#007bff',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  shareButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  backButton: {
    backgroundColor: '#6c757d',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default UserViewerScreen;
