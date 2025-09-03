/**
 * QR Display Screen
 * Shows the user's QR code for sharing their profile
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Share,
  Dimensions,
} from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { UserProfile, QRUserData } from '../types';
import { storageService } from '../services/StorageService';
import { generateQRUserData } from '../utils/QRUtils';

interface QRDisplayScreenProps {
  navigation: any;
}

const { width } = Dimensions.get('window');
const QR_SIZE = width * 0.7;

const QRDisplayScreen: React.FC<QRDisplayScreenProps> = ({ navigation }) => {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [qrData, setQrData] = useState<QRUserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUserProfile();
  }, []);

  /**
   * Load user profile and generate QR data
   */
  const loadUserProfile = async () => {
    try {
      const profile = await storageService.getUserProfile();
      if (profile) {
        setUserProfile(profile);
        const qrUserData = generateQRUserData(profile);
        setQrData(qrUserData);
      } else {
        Alert.alert(
          'No Profile Found',
          'Please create your profile first.',
          [
            {
              text: 'Create Profile',
              onPress: () => navigation.navigate('Profile'),
            },
          ]
        );
      }
    } catch (error) {
      console.error('Error loading profile:', error);
      Alert.alert('Error', 'Failed to load profile data');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Share QR code data
   */
  const shareQRCode = async () => {
    if (!qrData) return;

    try {
      const shareData = {
        message: `Check out my profile!\n\nName: ${userProfile?.name}\nEmail: ${userProfile?.email}\nPhone: ${userProfile?.phone}`,
        title: 'My Profile QR Code',
      };

      await Share.share(shareData);
    } catch (error) {
      console.error('Error sharing QR code:', error);
      Alert.alert('Error', 'Failed to share QR code');
    }
  };

  /**
   * Copy QR data to clipboard
   */
  const copyQRData = () => {
    if (!qrData) return;

    // Note: You would need to install @react-native-clipboard/clipboard for this
    // For now, we'll just show an alert
    Alert.alert(
      'QR Data',
      `QR Code contains: ${JSON.stringify(qrData, null, 2)}`,
      [{ text: 'OK' }]
    );
  };

  /**
   * Navigate to profile editing
   */
  const editProfile = () => {
    navigation.navigate('Profile');
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading QR code...</Text>
      </View>
    );
  }

  if (!userProfile || !qrData) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>No profile data available</Text>
        <TouchableOpacity style={styles.button} onPress={editProfile}>
          <Text style={styles.buttonText}>Create Profile</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Your QR Code</Text>
        <Text style={styles.subtitle}>
          Share this QR code to let others access your profile
        </Text>
      </View>

      <View style={styles.qrContainer}>
        <View style={styles.qrWrapper}>
          <QRCode
            value={JSON.stringify(qrData)}
            size={QR_SIZE}
            color="#000"
            backgroundColor="#fff"
            logoSize={30}
            logoMargin={2}
            logoBorderRadius={15}
            quietZone={10}
          />
        </View>
        
        <Text style={styles.qrLabel}>Scan this QR code to view my profile</Text>
      </View>

      <View style={styles.profileInfo}>
        <Text style={styles.profileTitle}>Profile Preview</Text>
        <View style={styles.profileItem}>
          <Text style={styles.profileLabel}>Name:</Text>
          <Text style={styles.profileValue}>{userProfile.name}</Text>
        </View>
        <View style={styles.profileItem}>
          <Text style={styles.profileLabel}>Email:</Text>
          <Text style={styles.profileValue}>{userProfile.email}</Text>
        </View>
        <View style={styles.profileItem}>
          <Text style={styles.profileLabel}>Phone:</Text>
          <Text style={styles.profileValue}>{userProfile.phone}</Text>
        </View>
        {userProfile.company && (
          <View style={styles.profileItem}>
            <Text style={styles.profileLabel}>Company:</Text>
            <Text style={styles.profileValue}>{userProfile.company}</Text>
          </View>
        )}
        {userProfile.position && (
          <View style={styles.profileItem}>
            <Text style={styles.profileLabel}>Position:</Text>
            <Text style={styles.profileValue}>{userProfile.position}</Text>
          </View>
        )}
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.actionButton} onPress={shareQRCode}>
          <Text style={styles.actionButtonText}>Share Profile</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton} onPress={copyQRData}>
          <Text style={styles.actionButtonText}>View QR Data</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.editButton} onPress={editProfile}>
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    fontSize: 18,
    color: '#666',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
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
  qrContainer: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    margin: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  qrWrapper: {
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 15,
  },
  qrLabel: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  profileInfo: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  profileTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  profileItem: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  profileLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    width: 80,
  },
  profileValue: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  buttonContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  actionButton: {
    backgroundColor: '#007bff',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  editButton: {
    backgroundColor: '#6c757d',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  editButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#007bff',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default QRDisplayScreen;
