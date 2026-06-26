# 🛡️ SafeGuard — Women's Safety Solution

> A comprehensive Android safety application designed to provide instant protection and real-time assistance for women in emergency situations.

---

## 📱 Overview

SafeGuard is a mobile safety application built for Android that empowers users with a suite of real-time safety tools. From SOS alerts to live GPS tracking, the app is designed to respond fast — even when the user can't.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🆘 SOS Alert | One-tap emergency alert sent to pre-configured contacts |
| 📍 Live GPS Tracking | Real-time location sharing with trusted contacts |
| 📳 Shake Detection | Triggers SOS automatically when the phone is shaken |
| 📞 Fake Call | Simulates an incoming call to help escape uncomfortable situations |
| 🎙️ Voice Activation | Hands-free SOS trigger using a voice command |
| 👤 User Profiles | Secure user accounts with Google OAuth via Firebase Auth |
| 📲 SMS Notifications | Emergency SMS to contacts using Twilio API |
| 🔄 Real-time Sync | Live data sync across 10+ safety modules using Firestore |

---

## 🏗️ Architecture

```
SafeGuard/
│
├── Android App (Kotlin/Java)
│   ├── UI Layer          → Activities, Fragments
│   ├── Service Layer     → Background services for shake & voice detection
│   ├── Firebase Module   → Auth, Firestore real-time sync
│   └── Sensor Module     → GPS, Accelerometer, Microphone
│
├── Backend / Cloud
│   ├── Firebase Auth     → Google OAuth login
│   ├── Cloud Firestore   → User profiles & safety contacts storage
│   └── Twilio API        → SMS notifications to emergency contacts
│
└── Web Dashboard (React.js)
    └── Google Maps API   → Live location tracking view
```

---

## 🛠️ Tech Stack

**Mobile (Android)**
- Kotlin / Java
- Firebase Authentication (Google OAuth)
- Cloud Firestore (Real-time database)
- Android Sensors API (Accelerometer, GPS, Microphone)

**Backend / Services**
- Twilio API — Emergency SMS delivery
- Firebase Cloud Firestore — User data & contact management

**Web**
- React.js — Live tracking dashboard
- Google Maps API — Location visualization

---

## 🔄 How It Works

### SOS Flow
```
User triggers SOS (tap / shake / voice)
        ↓
App fetches current GPS coordinates
        ↓
Firestore updates live location
        ↓
Twilio sends SMS to emergency contacts
        ↓
Contacts receive location link + alert message
```

### Authentication Flow
```
User opens app
     ↓
Google OAuth via Firebase Auth
     ↓
User profile created/fetched from Firestore
     ↓
Emergency contacts stored securely
```

---

## 📊 Modules Overview

The app consists of **10+ real-time safety modules** including:

1. SOS Alert System
2. Live Location Tracker
3. Emergency Contact Manager
4. Shake Detection Service
5. Fake Incoming Call Simulator
6. Voice Command Listener
7. Safe Route Suggestions
8. Incident History Log
9. Battery-Aware Background Service
10. Notification & Alert Manager

---

## 🔐 Security

- All user data stored in **Firebase Cloud Firestore** with role-based access rules
- Authentication handled via **Google OAuth 2.0** — no passwords stored
- SMS delivery secured through **Twilio's verified sender API**
- Location data only shared during an active SOS session

---

## 🚀 Getting Started

### Prerequisites
- Android Studio (latest)
- Android device / emulator with API level 21+
- Firebase project (with Auth & Firestore enabled)
- Twilio account (for SMS)

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/safeguard.git
   cd safeguard
   ```

2. **Add Firebase config**
   - Download `google-services.json` from your Firebase console
   - Place it in the `/app` directory

3. **Add Twilio credentials**
   - Add your Twilio Account SID, Auth Token, and phone number to `local.properties` or a secure config file

4. **Build and run**
   - Open in Android Studio
   - Sync Gradle and run on your device/emulator

---

## 👨‍💻 Developer

**Raghava Reddy R Gouda**
- 📧 raghava97394@gmail.com
- 🔗 [LinkedIn](www.linkedin.com/in/raghava-reddy-r-gouda-b4840a360)
- 🎓 B.E. Information Science & Engineering — JSS Academy of Technical Education (2022–2026)

---



> *Built with the goal of making every woman feel safer. 🛡️*
