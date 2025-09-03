# API Documentation

This document provides detailed information about the components, services, and utilities in the QR Scanner with User Data Management app.

## 📋 Table of Contents

- [Types](#types)
- [Services](#services)
- [Components](#components)
- [Screens](#screens)
- [Navigation](#navigation)
- [Utils](#utils)
- [Constants](#constants)

## Types

### QRUserData

```typescript
interface QRUserData {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  jobTitle: string;
  bio: string;
  createdAt: string;
}
```

**Description**: Represents user profile data that can be stored and shared via QR codes.

**Properties**:
- `id`: Unique identifier for the user
- `name`: User's full name
- `email`: User's email address
- `phone`: User's phone number
- `company`: User's company name
- `jobTitle`: User's job title
- `bio`: User's biography or description
- `createdAt`: Timestamp when the profile was created

## Services

### StorageService

**Location**: `src/services/StorageService.ts`

**Description**: Handles local data storage operations using AsyncStorage.

#### Methods

##### `saveUserData(userData: QRUserData): Promise<void>`

Saves user data to local storage.

**Parameters**:
- `userData`: The user data object to save

**Returns**: Promise that resolves when data is saved

**Example**:
```typescript
const userData: QRUserData = {
  id: '1',
  name: 'John Doe',
  email: 'john@example.com',
  // ... other properties
};

await StorageService.saveUserData(userData);
```

##### `getUserData(): Promise<QRUserData | null>`

Retrieves user data from local storage.

**Returns**: Promise that resolves with user data or null if no data exists

**Example**:
```typescript
const userData = await StorageService.getUserData();
if (userData) {
  console.log('User name:', userData.name);
}
```

##### `clearUserData(): Promise<void>`

Clears all user data from local storage.

**Returns**: Promise that resolves when data is cleared

**Example**:
```typescript
await StorageService.clearUserData();
```

## Components

### QRScanner

**Location**: `src/components/QRScanner.tsx`

**Description**: Handles QR code scanning with camera permission management.

#### Props

```typescript
interface QRScannerProps {
  onQRCodeScanned: (userData: QRUserData) => void;
  onClose: () => void;
}
```

- `onQRCodeScanned`: Callback function called when a QR code is successfully scanned
- `onClose`: Callback function called when the scanner is closed

#### Features

- **Camera Permission Handling**: Automatically requests and manages camera permissions
- **Platform-Specific Permissions**: Handles iOS and Android permission differences
- **User-Friendly UI**: Provides clear feedback for permission states
- **Error Handling**: Gracefully handles permission denials and errors

#### Usage

```typescript
<QRScanner
  onQRCodeScanned={(userData) => {
    // Handle scanned user data
    console.log('Scanned user:', userData);
  }}
  onClose={() => {
    // Handle scanner close
    navigation.goBack();
  }}
/>
```

## Screens

### HomeScreen

**Location**: `src/screens/HomeScreen.tsx`

**Description**: Main navigation screen with options to create profile, view QR code, and scan QR codes.

#### Features

- Navigation buttons to all major app functions
- Welcome message and app description
- Clean, intuitive interface

### ProfileScreen

**Location**: `src/screens/ProfileScreen.tsx`

**Description**: Screen for creating and editing user profiles.

#### Features

- Form fields for all user information
- Input validation
- Save functionality with local storage
- Auto-population of existing data

#### Form Fields

- Name (required)
- Email (required, with email validation)
- Phone (optional)
- Company (optional)
- Job Title (optional)
- Bio (optional, multiline)

### QRDisplayScreen

**Location**: `src/screens/QRDisplayScreen.tsx`

**Description**: Displays generated QR code and user information.

#### Features

- QR code generation and display
- User information display
- Share functionality
- Regenerate QR code option

### QRScannerScreen

**Location**: `src/screens/QRScannerScreen.tsx`

**Description**: Screen that contains the QR scanner component.

#### Features

- Integrates QRScanner component
- Handles navigation after scanning
- Error handling for scanning failures

### UserViewerScreen

**Location**: `src/screens/UserViewerScreen.tsx`

**Description**: Displays information from scanned QR codes.

#### Features

- User information display
- Contact options (call, email)
- Save to contacts functionality
- Navigation back to home

## Navigation

### AppNavigator

**Location**: `src/navigation/AppNavigator.tsx`

**Description**: Main navigation configuration for the app.

#### Navigation Structure

```
Stack Navigator
├── HomeScreen
├── ProfileScreen
├── QRDisplayScreen
├── QRScannerScreen
└── UserViewerScreen
```

#### Navigation Options

- **Header Configuration**: Custom headers for each screen
- **Back Button**: Automatic back button handling
- **Screen Options**: Custom styling and behavior per screen

## Utils

### QRUtils

**Location**: `src/utils/QRUtils.ts`

**Description**: Utility functions for QR code data handling.

#### Functions

##### `parseQRData(data: string): QRUserData | null`

Parses QR code data string into QRUserData object.

**Parameters**:
- `data`: Raw QR code data string

**Returns**: Parsed user data object or null if parsing fails

**Example**:
```typescript
const qrData = '{"id":"1","name":"John Doe",...}';
const userData = parseQRData(qrData);
if (userData) {
  console.log('Parsed user:', userData.name);
}
```

##### `generateQRData(userData: QRUserData): string`

Generates QR code data string from user data object.

**Parameters**:
- `userData`: User data object to convert

**Returns**: JSON string representation of user data

**Example**:
```typescript
const userData: QRUserData = { /* ... */ };
const qrData = generateQRData(userData);
// qrData can be used to generate QR code
```

## Constants

### App Constants

**Location**: `src/constants/index.ts`

**Description**: Application-wide constants and configuration.

#### Constants

- **Storage Keys**: Keys used for AsyncStorage operations
- **App Configuration**: App-wide settings and configurations
- **UI Constants**: Colors, dimensions, and styling constants

## Error Handling

### Common Error Scenarios

1. **Camera Permission Denied**
   - User-friendly error messages
   - Guidance to device settings
   - Graceful fallback behavior

2. **Invalid QR Code Data**
   - Validation of QR code format
   - Error messages for invalid data
   - Retry mechanisms

3. **Storage Errors**
   - AsyncStorage operation failures
   - Data corruption handling
   - Recovery mechanisms

## Performance Considerations

### Optimization Strategies

1. **Lazy Loading**: Components are loaded only when needed
2. **Memory Management**: Proper cleanup of camera resources
3. **Data Validation**: Input validation to prevent errors
4. **Error Boundaries**: Graceful error handling throughout the app

## Security Considerations

### Data Protection

1. **Local Storage Only**: User data is stored locally, not transmitted
2. **Input Validation**: All user inputs are validated
3. **Permission Handling**: Proper camera permission management
4. **Error Sanitization**: Error messages don't expose sensitive information

## Testing

### Recommended Testing Areas

1. **Component Testing**: Test individual components in isolation
2. **Integration Testing**: Test component interactions
3. **Permission Testing**: Test camera permission scenarios
4. **Data Persistence**: Test storage and retrieval operations
5. **Navigation Testing**: Test screen transitions and navigation

## Future Enhancements

### Planned Features

1. **Real QR Scanning**: Implement actual camera-based QR scanning
2. **Data Validation**: Enhanced input validation and sanitization
3. **Offline Support**: Better offline functionality
4. **Performance Monitoring**: Add performance tracking
5. **Accessibility**: Enhanced accessibility features

---

This documentation is maintained alongside the codebase. Please update it when making changes to the API or adding new features.
