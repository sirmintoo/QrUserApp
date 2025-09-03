/**
 * QR Scanner Component
 * Handles QR code scanning with camera permissions
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  TouchableOpacity,
  Dimensions,
  Platform,
} from 'react-native';
import { request, PERMISSIONS, RESULTS, check } from 'react-native-permissions';
import { QRUserData } from '../types';
import { parseQRData } from '../utils/QRUtils';

interface QRScannerProps {
  onQRCodeScanned: (userData: QRUserData) => void;
  onClose: () => void;
}

const { width, height } = Dimensions.get('window');

const QRScanner: React.FC<QRScannerProps> = ({ onQRCodeScanned, onClose }) => {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [isScanning, setIsScanning] = useState(true);

  useEffect(() => {
    checkCameraPermission();
  }, []);

  /**
   * Get the appropriate camera permission for the platform
   */
  const getCameraPermission = () => {
    if (Platform.OS === 'ios') {
      return PERMISSIONS.IOS.CAMERA;
    } else {
      return PERMISSIONS.ANDROID.CAMERA;
    }
  };

  /**
   * Check current camera permission status
   */
  const checkCameraPermission = async () => {
    try {
      const permission = getCameraPermission();
      const result = await check(permission);
      setHasPermission(result === RESULTS.GRANTED);
    } catch (error) {
      console.error('Error checking camera permission:', error);
      setHasPermission(false);
    }
  };

  /**
   * Request camera permission for QR scanning
   */
  const requestCameraPermission = async () => {
    try {
      const permission = getCameraPermission();
      const result = await request(permission);
      
      if (result === RESULTS.GRANTED) {
        setHasPermission(true);
      } else if (result === RESULTS.DENIED) {
        setHasPermission(false);
        Alert.alert(
          'Permission Denied',
          'Camera permission is required to scan QR codes. Please enable it in your device settings.',
          [
            { text: 'OK', onPress: onClose }
          ]
        );
      } else if (result === RESULTS.BLOCKED) {
        setHasPermission(false);
        Alert.alert(
          'Permission Blocked',
          'Camera permission has been blocked. Please enable it in your device settings to scan QR codes.',
          [
            { text: 'OK', onPress: onClose }
          ]
        );
      } else {
        setHasPermission(false);
      }
    } catch (error) {
      console.error('Error requesting camera permission:', error);
      setHasPermission(false);
    }
  };

  /**
   * Handle QR code detection
   * @param event - QR code scan event
   */
  const handleQRCodeRead = (event: any) => {
    if (!isScanning) return;

    setIsScanning(false);
    const { data } = event;

    try {
      // Parse the QR code data
      const userData = parseQRData(data);

      if (userData) {
        // Valid QR code with user data
        onQRCodeScanned(userData);
      } else {
        // Invalid QR code
        Alert.alert(
          'Invalid QR Code',
          'This QR code does not contain valid user data.',
          [
            {
              text: 'Try Again',
              onPress: () => setIsScanning(true),
            },
            {
              text: 'Cancel',
              onPress: onClose,
            },
          ]
        );
      }
    } catch (error) {
      console.error('Error processing QR code:', error);
      Alert.alert(
        'Error',
        'Failed to process QR code. Please try again.',
        [
          {
            text: 'Try Again',
            onPress: () => setIsScanning(true),
          },
          {
            text: 'Cancel',
            onPress: onClose,
          },
        ]
      );
    }
  };

  // Show permission request screen
  if (hasPermission === null) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>Requesting camera permission...</Text>
      </View>
    );
  }

  // Show permission denied screen
  if (hasPermission === false) {
    return (
      <View style={styles.container}>
        <View style={styles.permissionContainer}>
          <Text style={styles.permissionTitle}>Camera Permission Required</Text>
          <Text style={styles.permissionMessage}>
            This app needs camera access to scan QR codes. Please grant permission to continue.
          </Text>
          <TouchableOpacity style={styles.primaryButton} onPress={requestCameraPermission}>
            <Text style={styles.primaryButtonText}>Grant Permission</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryButton} onPress={onClose}>
            <Text style={styles.secondaryButtonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Show camera scanner placeholder
  return (
    <View style={styles.container}>
      <View style={styles.scannerPlaceholder}>
        <Text style={styles.scannerTitle}>QR Code Scanner</Text>
        <Text style={styles.scannerMessage}>
          Camera permission granted! QR scanning functionality will be implemented here.
        </Text>
        <Text style={styles.scannerSubMessage}>
          For now, you can test the app by creating a profile and generating a QR code.
        </Text>
        
        <View style={styles.scannerFrame}>
          <View style={styles.corner} />
          <View style={[styles.corner, styles.topRight]} />
          <View style={[styles.corner, styles.bottomLeft]} />
          <View style={[styles.corner, styles.bottomRight]} />
        </View>
        
        <TouchableOpacity style={styles.buttonTouchable} onPress={onClose}>
          <Text style={styles.buttonText}>Close Scanner</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    height: '100%',
  },
  centerText: {
    flex: 1,
    fontSize: 18,
    padding: 32,
    color: '#fff',
    textAlign: 'center',
  },
  textBold: {
    fontWeight: '500',
    color: '#000',
  },
  buttonText: {
    fontSize: 21,
    color: '#fff',
  },
  buttonTouchable: {
    fontSize: 16,
    backgroundColor: '#007bff',
    marginTop: 32,
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
  },
  marker: {
    borderColor: '#00ff00',
    borderWidth: 2,
  },
  message: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#007bff',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    marginBottom: 10,
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  permissionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
  },
  permissionMessage: {
    fontSize: 16,
    color: '#e6f3ff',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
  },
  primaryButton: {
    backgroundColor: '#007bff',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
    marginBottom: 15,
    minWidth: 200,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#fff',
    minWidth: 200,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  scannerPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  scannerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  scannerMessage: {
    fontSize: 16,
    color: '#e6f3ff',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 10,
  },
  scannerSubMessage: {
    fontSize: 14,
    color: '#ccc',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 40,
  },
  scannerFrame: {
    width: 250,
    height: 250,
    position: 'relative',
    marginBottom: 40,
  },
  corner: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderColor: '#00ff00',
    borderWidth: 3,
    borderTopWidth: 3,
    borderLeftWidth: 3,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    top: 0,
    left: 0,
  },
  topRight: {
    top: 0,
    right: 0,
    left: 'auto',
    borderTopWidth: 3,
    borderRightWidth: 3,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
  },
  bottomLeft: {
    bottom: 0,
    top: 'auto',
    borderBottomWidth: 3,
    borderLeftWidth: 3,
    borderTopWidth: 0,
    borderRightWidth: 0,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    top: 'auto',
    left: 'auto',
    borderBottomWidth: 3,
    borderRightWidth: 3,
    borderTopWidth: 0,
    borderLeftWidth: 0,
  },
});

export default QRScanner;
