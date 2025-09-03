# QR Scanner with User Data Management

A React Native application that allows users to create profiles, generate QR codes, and scan QR codes to view user information. The app stores user data locally and provides a seamless experience for sharing and viewing user profiles.

## 🚀 Features

- **User Profile Creation**: Create detailed user profiles with personal information
- **QR Code Generation**: Generate QR codes containing user profile data
- **QR Code Scanning**: Scan QR codes to view user profiles (placeholder implementation)
- **Local Data Storage**: Store user data locally using AsyncStorage
- **Modern UI**: Clean and intuitive user interface
- **Cross-Platform**: Works on both iOS and Android
- **TypeScript Support**: Full type safety throughout the application

## 📱 Screenshots

The app includes the following screens:
- **Home Screen**: Main navigation hub
- **Profile Screen**: Create and edit user profiles
- **QR Display Screen**: View and share generated QR codes
- **QR Scanner Screen**: Scan QR codes (placeholder implementation)
- **User Viewer Screen**: Display scanned user information

## 🛠️ Tech Stack

- **React Native 0.81.1**: Cross-platform mobile development
- **TypeScript**: Type-safe JavaScript
- **React Navigation**: Navigation between screens
- **AsyncStorage**: Local data persistence
- **React Native SVG**: SVG rendering for QR codes
- **React Native QRCode SVG**: QR code generation
- **React Native Permissions**: Camera permission handling
- **React Native Vector Icons**: Icon library

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (v18.20.8 or higher)
- **npm** or **yarn**
- **React Native CLI**
- **Android Studio** (for Android development)
- **Xcode** (for iOS development, macOS only)
- **Java Development Kit (JDK)**
- **CocoaPods** (for iOS dependencies)

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd QrUserApp
```

### 2. Install Dependencies

```bash
npm install
```

### 3. iOS Setup (macOS only)

```bash
cd ios
pod install
cd ..
```

### 4. Android Setup

Make sure you have:
- Android Studio installed
- Android SDK configured
- Android emulator or physical device connected

### 5. Run the Application

#### For Android:
```bash
npm run android
```

#### For iOS (macOS only):
```bash
npm run ios
```

## 📁 Project Structure

```
QrUserApp/
├── src/
│   ├── components/          # Reusable UI components
│   │   └── QRScanner.tsx   # QR code scanner component
│   ├── screens/            # Application screens
│   │   ├── HomeScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   ├── QRDisplayScreen.tsx
│   │   ├── QRScannerScreen.tsx
│   │   └── UserViewerScreen.tsx
│   ├── navigation/         # Navigation configuration
│   │   └── AppNavigator.tsx
│   ├── services/          # Business logic and API calls
│   │   └── StorageService.ts
│   ├── types/             # TypeScript type definitions
│   │   └── index.ts
│   ├── utils/             # Utility functions
│   │   └── QRUtils.ts
│   └── constants/         # App constants
│       └── index.ts
├── android/               # Android-specific files
├── ios/                   # iOS-specific files
├── App.tsx               # Main application component
└── package.json          # Dependencies and scripts
```

## 🔧 Configuration

### Android Permissions

The app requires camera permission for QR code scanning. This is already configured in:
- `android/app/src/main/AndroidManifest.xml`

### iOS Permissions

Camera usage description is configured in:
- `ios/QrUserApp/Info.plist`

## 📖 Usage Guide

### Creating a User Profile

1. Open the app and navigate to the Profile screen
2. Fill in your personal information:
   - Name
   - Email
   - Phone
   - Company
   - Job Title
   - Bio
3. Tap "Save Profile" to store your information

### Generating a QR Code

1. After creating a profile, navigate to the QR Display screen
2. Your QR code will be automatically generated
3. Share the QR code with others

### Scanning QR Codes

1. Navigate to the QR Scanner screen
2. Grant camera permission when prompted
3. Point the camera at a QR code to scan it
4. View the user information from the scanned QR code

## 🐛 Troubleshooting

### Common Issues

#### Build Errors
- Clean build cache: `cd android && ./gradlew clean && cd ..`
- Clear npm cache: `npm cache clean --force`
- Reinstall dependencies: `rm -rf node_modules && npm install`

#### Permission Issues
- Ensure camera permissions are granted in device settings
- Check that permissions are properly configured in platform files

#### QR Code Issues
- Ensure QR codes contain valid JSON data
- Check that the QR code is not damaged or blurry

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit your changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the troubleshooting section above
2. Search existing issues in the repository
3. Create a new issue with detailed information about your problem

## 🔮 Future Enhancements

- [ ] Implement actual QR code scanning functionality
- [ ] Add user authentication
- [ ] Implement cloud data synchronization
- [ ] Add QR code history
- [ ] Implement QR code customization options
- [ ] Add export functionality for user data
- [ ] Implement dark mode support
- [ ] Add accessibility features

## 📊 Performance Notes

- The app uses AsyncStorage for local data persistence
- QR codes are generated on-demand to save memory
- Camera permissions are handled gracefully with user-friendly messages
- The app is optimized for both iOS and Android platforms

---

**Note**: The QR code scanning functionality is currently implemented as a placeholder. The camera permission system is fully functional, but actual QR code detection will need to be implemented using a suitable camera library.