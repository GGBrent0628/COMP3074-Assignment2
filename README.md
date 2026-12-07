# COMP3074 Assignment 2 – React Native Pay Calculator

Brent Joshua Samson – 101580271

## Run on the Android Emulator
1. Start an Android Emulator from Android Studio (Device Manager).
2. `npm install`
3. `npx expo start` then press `a` to open the app on the emulator.

## Structure
- `App.js` – Drawer navigation (Main, About)
- `src/screens/MainScreen.js` – inputs, validation, results
- `src/screens/AboutScreen.js` – name and student ID, button back to Main
- `src/utils/payCalculator.js` – pay/overtime/total/tax logic
