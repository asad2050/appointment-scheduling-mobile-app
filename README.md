# Scheduling App

A React Native mobile application built using Expo Router that allows users to discover service providers and book appointments seamlessly.

---

## 📌 Problem Statement

The goal of this application is to provide a simple and efficient platform where users can:

* View available service providers
* Select time slots
* Book and manage appointments

---

## 🚀 Features

* **Authentication**

  * Mock login/logout system with persistent session

* **Home Dashboard**

  * Browse service providers by category
  * Clean and responsive UI

* **Provider Details**

  * View profile, ratings, and available time slots

* **Appointment Booking**

  * Select a time slot and confirm booking
  * Selected slots are removed after booking

* **Appointment Management**

  * View all appointments
  * Cancel existing bookings

* **Data Persistence**

  * State is stored locally using Zustand + AsyncStorage

---

## 🧠 Architecture & Approach

* **Frontend**: React Native (Expo)
* **Routing**: File-based navigation using Expo Router
* **State Management**: Zustand for global state
* **Persistence Layer**: AsyncStorage

### Flow:

Login → Home → Provider → Slot Selection → Booking → Appointments

### Key Design Decisions:

* Used **Zustand** for simplicity and performance
* Used **Expo Router** for scalable navigation (similar to Next.js)
* Used **local storage** instead of backend for faster development

---

## ⚠️ Assumptions

* Authentication is mocked (no real backend)
* Providers and slots are static (mock data)
* No real-time slot locking (single-user simulation)

---

## 🛠️ Tech Stack

* Expo (React Native)
* Expo Router
* Zustand
* AsyncStorage
* JavaScript (ES6+)

---

## 📦 Installation & Setup

### Using npm:
```bash
npm install
npx expo start
```

### Using bun:
```bash
bun install
bun expo start
```

Run on:

* Android Emulator (`a`)
* iOS Simulator (`i`)
* Expo Go (QR scan)

---

## 📂 Project Structure

* `app/` → Screens (Expo Router)
* `components/` → Reusable UI components
* `store/` → Zustand store
* `data/` → Mock data
* `constants/` → Theme & styles

---

## 📱 APK Download

👉 [https://drive.google.com/file/d/1I-45h78lc9Q1P7JBmnzZdmzFi6P6ULnK/view?usp=drive_link]

---

## 🎥 Demo Video

👉 [https://drive.google.com/file/d/174YCH9oHIXSXABnv4iNvuNV6fll-BTUo/view?usp=sharing]

---

## 🔧 Build APK

```bash
# npm
npx eas build --platform android --profile preview

# bun
bun x eas build --platform android --profile preview
```

---

## 📈 Future Improvements

* Backend integration (Node.js / Firebase / Supabase)
* Real-time slot updates
* Push notifications
* Calendar integration
* Rescheduling functionality
