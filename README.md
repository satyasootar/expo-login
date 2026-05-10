# Telecare AI - Authentication UI Clone

This repository contains a pixel-perfect recreation of a Dribbble-inspired mobile authentication UI using **React Native** and **Expo**. The project strictly adheres to utilizing core React Native components (such as `View`, `Text`, `TextInput`, `ScrollView`, `KeyboardAvoidingView`, and `Pressable`) without relying on any external component UI libraries.

### Features

- **Three Complete Screens**:
  1. Sign In
  2. Sign Up (with password mismatch validation)
  3. Forgot Password (with interactive radio-selection methods)
- **Custom Design Elements**: Neomorphic-style soft drop shadows, rounded input fields, dynamic focus states, and custom logo implementation using precise `View` positioning.
- **Responsive & Safe**: Integrated `react-native-safe-area-context` to automatically fit inside device notch/edge-to-edge constraints on iOS and Android. Dynamic `KeyboardAvoidingView` to prevent the keyboard from blocking the user's inputs.
- **Routing**: File-based navigation via `expo-router`.

## Screenshots

> _Add your screenshots below!_

### Sign In

<!-- Add Sign In screenshot here -->

<br/><br/><br/>

### Sign Up

<!-- Add Sign Up screenshot here -->

<br/><br/><br/>

### Forgot Password

<!-- Add Forgot Password screenshot here -->

<br/><br/><br/>

## Tech Stack

- React Native
- Expo & Expo Router
- `@expo/vector-icons` (Feather, FontAwesome)

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the application:**

   ```bash
   npx expo start
   ```

3. **Run on a device:**
   Use the **Expo Go** app on your physical device to scan the QR code from the terminal, or launch an iOS Simulator/Android Emulator by pressing `i` or `a` respectively.
