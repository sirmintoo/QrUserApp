# Developer Guide - QR Scanner with User Data Management

This guide provides comprehensive information for developers working on the QR Scanner with User Data Management app.

## 🏗️ Architecture Overview

### Project Structure

```
QrUserApp/
├── src/
│   ├── components/          # Reusable UI components
│   ├── screens/            # Application screens
│   ├── navigation/         # Navigation configuration
│   ├── services/          # Business logic and data services
│   ├── types/             # TypeScript type definitions
│   ├── utils/             # Utility functions
│   └── constants/         # App constants
├── android/               # Android-specific configuration
├── ios/                   # iOS-specific configuration
├── App.tsx               # Main application entry point
└── package.json          # Dependencies and scripts
```

### Technology Stack

- **React Native 0.81.1**: Cross-platform mobile framework
- **TypeScript**: Type-safe JavaScript development
- **React Navigation 6**: Navigation library
- **AsyncStorage**: Local data persistence
- **React Native SVG**: SVG rendering
- **React Native QRCode SVG**: QR code generation
- **React Native Permissions**: Permission management

## 🚀 Development Setup

### Prerequisites

- **Node.js**: v18.20.8 or higher
- **npm**: v10.8.2 or higher
- **React Native CLI**: Latest version
- **Android Studio**: For Android development
- **Xcode**: For iOS development (macOS only)
- **Java Development Kit (JDK)**: Version 11 or higher
- **CocoaPods**: For iOS dependencies

### Environment Setup

1. **Install React Native CLI**:
   ```bash
   npm install -g react-native-cli
   ```

2. **Clone and Install Dependencies**:
   ```bash
   git clone <repository-url>
   cd QrUserApp
   npm install
   ```

3. **iOS Setup (macOS only)**:
   ```bash
   cd ios
   pod install
   cd ..
   ```

4. **Android Setup**:
   - Install Android Studio
   - Configure Android SDK
   - Set up environment variables

### Development Commands

```bash
# Start Metro bundler
npm start

# Run on Android
npm run android

# Run on iOS (macOS only)
npm run ios

# Run tests
npm test

# Lint code
npm run lint

# Type checking
npm run type-check
```

## 📁 Code Organization

### Components

Components are located in `src/components/` and follow these principles:

- **Single Responsibility**: Each component has one clear purpose
- **Reusability**: Components are designed to be reusable
- **Props Interface**: Clear TypeScript interfaces for props
- **Error Handling**: Proper error boundaries and handling

#### Example Component Structure

```typescript
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface ComponentProps {
  title: string;
  onPress: () => void;
}

const Component: React.FC<ComponentProps> = ({ title, onPress }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default Component;
```

### Screens

Screens are located in `src/screens/` and represent full-screen components:

- **Navigation Integration**: Each screen integrates with React Navigation
- **State Management**: Local state management using React hooks
- **Lifecycle Management**: Proper component lifecycle handling
- **Error Boundaries**: Error handling for screen-level issues

### Services

Services in `src/services/` handle business logic and data operations:

- **Data Persistence**: AsyncStorage operations
- **API Integration**: Future API calls
- **Business Logic**: Complex operations and calculations
- **Error Handling**: Service-level error management

### Types

TypeScript types in `src/types/` provide type safety:

- **Interface Definitions**: Clear interfaces for data structures
- **Type Exports**: Centralized type exports
- **Documentation**: Well-documented type definitions

## 🔧 Configuration

### Android Configuration

#### Build Configuration (`android/app/build.gradle`)

```gradle
android {
    compileSdkVersion 34
    buildToolsVersion "34.0.0"
    
    defaultConfig {
        applicationId "com.qruserscanner"
        minSdkVersion 21
        targetSdkVersion 34
        versionCode 1
        versionName "1.0"
    }
}
```

#### Permissions (`android/app/src/main/AndroidManifest.xml`)

```xml
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.INTERNET" />
```

### iOS Configuration

#### Info.plist (`ios/QrUserApp/Info.plist`)

```xml
<key>NSCameraUsageDescription</key>
<string>This app needs camera access to scan QR codes</string>
```

#### Podfile (`ios/Podfile`)

```ruby
platform :ios, '11.0'
require_relative '../node_modules/react-native/scripts/react_native_pods'
require_relative '../node_modules/@react-native-community/cli-platform-ios/native_modules'

target 'QrUserApp' do
  config = use_native_modules!
  
  use_react_native!(
    :path => config[:reactNativePath],
    :hermes_enabled => true
  )
end
```

## 🧪 Testing

### Testing Strategy

1. **Unit Tests**: Test individual functions and components
2. **Integration Tests**: Test component interactions
3. **E2E Tests**: Test complete user workflows
4. **Manual Testing**: Device-specific testing

### Test Structure

```
__tests__/
├── components/
│   └── QRScanner.test.tsx
├── services/
│   └── StorageService.test.ts
├── utils/
│   └── QRUtils.test.ts
└── App.test.tsx
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## 🚀 Build and Deployment

### Development Builds

```bash
# Android Debug Build
npm run android

# iOS Debug Build (macOS only)
npm run ios
```

### Production Builds

```bash
# Android Release Build
cd android
./gradlew assembleRelease

# iOS Release Build (macOS only)
# Use Xcode to build and archive
```

### Build Configuration

#### Android Release Configuration

```gradle
buildTypes {
    release {
        minifyEnabled true
        proguardFiles getDefaultProguardFile("proguard-android.txt"), "proguard-rules.pro"
        signingConfig signingConfigs.release
    }
}
```

#### iOS Release Configuration

- Configure code signing in Xcode
- Set up provisioning profiles
- Configure app store distribution

## 🔍 Debugging

### Debug Tools

1. **React Native Debugger**: Standalone debugging tool
2. **Flipper**: Facebook's debugging platform
3. **Chrome DevTools**: Web-based debugging
4. **Xcode/Android Studio**: Native debugging

### Common Debug Scenarios

#### Metro Bundler Issues

```bash
# Clear Metro cache
npx react-native start --reset-cache

# Clear npm cache
npm cache clean --force
```

#### Build Issues

```bash
# Clean Android build
cd android && ./gradlew clean && cd ..

# Clean iOS build
cd ios && xcodebuild clean && cd ..

# Reinstall dependencies
rm -rf node_modules && npm install
```

#### Permission Issues

- Check platform-specific permission configurations
- Verify permission requests in code
- Test on physical devices

## 📊 Performance Optimization

### Best Practices

1. **Component Optimization**:
   - Use `React.memo` for expensive components
   - Implement proper `useCallback` and `useMemo`
   - Avoid unnecessary re-renders

2. **Memory Management**:
   - Clean up subscriptions and timers
   - Use proper lifecycle methods
   - Monitor memory usage

3. **Bundle Size**:
   - Use tree shaking
   - Optimize imports
   - Remove unused dependencies

### Performance Monitoring

```typescript
// Example performance monitoring
import { Performance } from 'react-native-performance';

const startTime = Performance.now();
// ... expensive operation
const endTime = Performance.now();
console.log(`Operation took ${endTime - startTime} milliseconds`);
```

## 🔒 Security Considerations

### Data Protection

1. **Local Storage**: Data is stored locally using AsyncStorage
2. **Input Validation**: All user inputs are validated
3. **Permission Handling**: Proper camera permission management
4. **Error Sanitization**: Error messages don't expose sensitive data

### Security Best Practices

```typescript
// Input validation example
const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Sanitize error messages
const sanitizeError = (error: Error): string => {
  // Remove sensitive information from error messages
  return error.message.replace(/password|token|key/gi, '[REDACTED]');
};
```

## 🤝 Contributing

### Development Workflow

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/new-feature`
3. **Make changes**: Follow coding standards
4. **Test changes**: Ensure all tests pass
5. **Commit changes**: Use conventional commit messages
6. **Push to branch**: `git push origin feature/new-feature`
7. **Create pull request**: Provide detailed description

### Coding Standards

1. **TypeScript**: Use strict TypeScript configuration
2. **ESLint**: Follow ESLint rules
3. **Prettier**: Use Prettier for code formatting
4. **Naming**: Use descriptive variable and function names
5. **Comments**: Document complex logic

### Commit Message Format

```
type(scope): description

[optional body]

[optional footer]
```

Examples:
- `feat(scanner): add QR code scanning functionality`
- `fix(permissions): resolve camera permission issue`
- `docs(readme): update installation instructions`

## 🐛 Troubleshooting

### Common Development Issues

#### Metro Bundler Won't Start

```bash
# Kill existing Metro processes
npx react-native start --reset-cache
```

#### Android Build Fails

```bash
# Clean and rebuild
cd android && ./gradlew clean && cd ..
npm run android
```

#### iOS Build Fails

```bash
# Clean and reinstall pods
cd ios && rm -rf Pods && pod install && cd ..
npm run ios
```

#### Permission Issues

- Check platform-specific permission configurations
- Verify permission requests in code
- Test on physical devices

### Debugging Tips

1. **Use console.log**: Add logging for debugging
2. **React Native Debugger**: Use for advanced debugging
3. **Device Logs**: Check device logs for native errors
4. **Network Inspection**: Monitor network requests

## 📚 Resources

### Documentation

- [React Native Documentation](https://reactnative.dev/)
- [React Navigation Documentation](https://reactnavigation.org/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [AsyncStorage Documentation](https://react-native-async-storage.github.io/async-storage/)

### Tools

- [React Native Debugger](https://github.com/jhen0409/react-native-debugger)
- [Flipper](https://fbflipper.com/)
- [React Native Performance](https://github.com/oblador/react-native-performance)

### Community

- [React Native Community](https://github.com/react-native-community)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/react-native)
- [Reddit r/reactnative](https://www.reddit.com/r/reactnative/)

---

This developer guide is maintained alongside the codebase. Please update it when making architectural changes or adding new development practices.
