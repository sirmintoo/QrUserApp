/**
 * QR Scanner Screen
 * Screen that contains the QR scanner component
 */

import React from 'react';
import { QRUserData } from '../types';
import { storageService } from '../services/StorageService';
import QRScanner from '../components/QRScanner';

interface QRScannerScreenProps {
  navigation: any;
}

const QRScannerScreen: React.FC<QRScannerScreenProps> = ({ navigation }) => {
  /**
   * Handle successful QR code scan
   * @param userData - Scanned user data from QR code
   */
  const handleQRCodeScanned = async (userData: QRUserData) => {
    try {
      // Save the scanned user data to local storage
      await storageService.saveScannedUser(userData);
      
      // Navigate to user viewer screen
      navigation.navigate('UserViewer', { userData });
    } catch (error) {
      console.error('Error handling scanned QR code:', error);
      // Still navigate to viewer even if saving fails
      navigation.navigate('UserViewer', { userData });
    }
  };

  /**
   * Handle QR scanner close
   */
  const handleClose = () => {
    navigation.goBack();
  };

  return (
    <QRScanner
      onQRCodeScanned={handleQRCodeScanned}
      onClose={handleClose}
    />
  );
};

export default QRScannerScreen;
