<p align="center">
  <img src="docs/images/logo.png" alt="SafeHaven logo" width="160">
</p>

<h1 align="center">SafeHaven</h1>

<p align="center">A BLE-based location tracking and response system for emergencies such as earthquakes: mobile app</p>

<p align="center">
  <b>English</b> · <a href="README.tr.md">Türkçe</a>
</p>

SafeHaven is a team project designed to help families keep track of their loved ones during a disaster and to help rescue teams set priorities. The idea is to collect the signals sent by Bluetooth Low Energy (BLE) wristbands that people wear and show them on a city map.

This repository contains the project's **mobile app** (Expo / React Native). The app is a prototype; the [Status](#status) section states clearly what works.

## Screenshots

The screenshots were taken before the language option was added.

| Login | Sign up | Density map | Building info | Person info |
|---|---|---|---|---|
| <img src="docs/images/giris.jpg" width="160" alt="Login screen"> | <img src="docs/images/kayit.jpg" width="160" alt="Sign-up screen"> | <img src="docs/images/harita.jpg" width="160" alt="Map with areas around buildings colored by density"> | <img src="docs/images/harita-bina.jpg" width="160" alt="Building label on the map"> | <img src="docs/images/harita-kisi.jpg" width="160" alt="Wristband owner's details on the map"> |

The images below are from an earlier version with sample data. The layout is similar in the current code; the fields and some of the text differ, and the data comes from Firebase.

| Profile | Edit profile | Devices | Add device | Emergency call |
|---|---|---|---|---|
| <img src="docs/images/profil.jpg" width="160" alt="Profile screen"> | <img src="docs/images/profil-duzenle.jpg" width="160" alt="Edit profile screen"> | <img src="docs/images/cihazlar.jpg" width="160" alt="List of registered devices"> | <img src="docs/images/cihaz-ekle.jpg" width="160" alt="Add device form"> | <img src="docs/images/acil-arama.jpg" width="160" alt="112 call confirmation"> |

## Features

- **Account:** sign up and log in with e-mail and password (Firebase Authentication)
- **Profile:** name, emergency contact, health issues, beacon and wristband number; profile photo upload from the gallery
- **Wristbands:** add, list and delete wristbands; each user sees their own records
- **Map:** buildings, wristbands and the user's location
- **Density colors:** the area around each building is colored by the number of signals within 200 meters

  | Number of signals | Color |
  |---|---|
  | 15 or more | Red |
  | 10–14 | Orange |
  | 1–9 | Yellow |
  | 0 | Green |

- **Emergency call:** call 112, the emergency number in Turkey, from the bell menu on the map, with confirmation
- **Language:** Turkish and English. The app starts in the phone's language; it can be changed on the login and profile screens, and the choice is remembered

## How the system was designed

1. BLE wristbands send unique signals.
2. The mobile app picks up the signals and stores them on the device.
3. When there is an internet connection, the data is sent to the cloud.
4. A web panel shows the detected people to the authorities on a live city map.

This is the design of the whole project. Not all of it is implemented in this repository.

## Status

| Part | Status |
|---|---|
| Sign-up, login, profile, wristband records | Connected to Firebase |
| Map and density calculation | Working; the buildings and signals are **sample data** in the code |
| Scanning for BLE signals | Not in this repository |
| Offline storage and sync | Not in this repository |
| Web panel for rescue teams | Not in this repository |

Known gap:

- **Report an Issue** only shows a confirmation message; it does not send a report.

## Setup

Requirements: Node.js 20 or later and npm.

```bash
git clone https://github.com/gorkem07e/SafeHaven.git
cd SafeHaven
npm ci
npx expo start
```

Scan the QR code in the terminal with your phone, or press `a` for Android or `i` for iOS.

- The project uses **Expo SDK 53**. If the Expo Go app on your phone does not support this version, you need an Expo Go that is compatible with SDK 53 or a development build (`npx expo run:android` / `npx expo run:ios`).
- In a separate Android build, the map needs a Google Maps key added to `app.json`.

### Firebase

The connection settings are in [`firebaseConfig.js`](firebaseConfig.js). To use your own project, change the `firebaseConfig` values in this file and turn on Email/Password sign-in, Firestore and Storage.

| Location | Content |
|---|---|
| Firestore `Users/{uid}` | `email`, `createdAt`, `fullName`, `emergencyContact`, `healthIssues`, `beaconID`, `wristbandID`, `photoURL` |
| Firestore `Wristbands/{id}` | `name`, `userID` (wristband number), `ownerID` (user who added the record) |
| Storage `profilePictures/{uid}.jpg` | Profile photo |

> **Important:** These records contain health and contact information. The Firestore and Storage rules must be set so that each person can access only their own record. The filter in the app does not provide protection by itself.

## Project structure

```text
app/                    Screens (Expo Router)
  login.tsx             Login
  SignUp.tsx            Sign-up
  profileSettings.tsx   Edit profile
  add-device.tsx        Add wristband
  (tabs)/               Profile, map and devices tabs
Components/             Bottom tab bar and language switch
i18n/                   Turkish and English texts, language selection
constants/              Tab icons
assets/                 Logo, app icons and font
docs/images/            README images
app.json                App name, icon and splash screen settings
firebaseConfig.js       Firebase connection
```

## Technologies

Expo SDK 53, React Native 0.79, React 19, TypeScript, Expo Router, Firebase (Authentication, Firestore, Storage), react-native-maps, React Native Paper, Reanimated.

## Team

Ferid Beraa Çoruh, Oğuz Emin Uçarcıoğlu, Görkem Ergen, Alper Dipci, Azat Özer

Advisor: Prof. Dr. Hilal Kazan
