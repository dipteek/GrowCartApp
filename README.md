# GlowCart — Beauty E-commerce (React Native CLI)

**Project:** GlowCart — Minimal cosmetics e-commerce app built with React Native CLI.

> This repository contains a starter implementation for the GlowCart assignment: onboarding, auth screens, product list, product detail, and profile screens. It consumes `https://dummyjson.com/products` and adapts the results to look like cosmetic products.

---

## 🔖 Project Overview

GlowCart is a minimal e-commerce mobile app built using **React Native (CLI)**. The goal is to replicate the provided UI and demonstrate clean architecture, reusable components, and a smooth UX while fetching product data from DummyJSON.

This project includes:
- Onboarding, Login, Register screens
- Product list 
- Product details screen with Add to Bag
- Profile screen with mock user info & settings
- Context API for state management
- Reusable components (ProductCard)

---

## 🧰 Tech Stack

- React Native (React Native CLI)
- React Navigation (v6)
- Context API for global state (auth & cart)
- Axios for API calls
- FlatList for product lists
- StyleSheet API for styling

Optional / recommended dev tools:
- Android Studio (emulator) or real Android device
- Xcode (macOS) to run iOS

---

## 📁 Folder / File Structure (suggested)

```
GlowCart/
├─ android/
├─ ios/
├─ src/
│  ├─ components/
│  │  ├─ ProductCard.js
│  ├─ context/
│  │  ├─ AuthContext.js
│  │  └─ CartContext.js
│  ├─ screens/
│  │  ├─ OnboardingScreen.js
│  │  ├─ LoginScreen.js
│  │  ├─ RegisterScreen.js
│  │  ├─ HomeScreen.js
│  │  ├─ ProductDetailsScreen.js
│  │  └─ ProfileScreen.js
│  ├─ navigation/
│  │  └─ MainTabNavigator.js
│  ├─ services/
│  │  └─ api.js
├─ App.js
├─ package.json
└─ README.md
```

---

## 🚀 Setup Instructions (Windows / macOS / Linux)

> These instructions assume you are using React Native CLI (not Expo).

### Prerequisites
- Node.js (16+ recommended)
- npm or yarn
- Java JDK 11 or later
- Android Studio (with Android SDK and emulator) or a physical Android device
- (macOS only) Xcode for iOS builds

### 1) Clone

```bash
git clone <https://github.com/dipteek/GrowCartApp.git> GlowCart
cd GlowCart
```

### 2) Install dependencies

```bash
npm install
# or
# yarn install
```

### 3) Android: start metro & run

Start Metro bundler (in project root):
```bash
npx react-native start
```

In another terminal, build and run on Android (emulator or connected device):
```bash
npx react-native run-android
```

If you hit ADB installation issues, try **adb devices** to verify connection, or run `cd android && ./gradlew clean` then `npx react-native run-android`.

### 4) iOS (macOS only)

```bash
cd ios
pod install
cd ..
npx react-native run-ios
```

---

## 🔌 API

All product data comes from:

```
https://dummyjson.com/products
```

Notes:
- The DummyJSON products list contains a mixture of categories. The app filters/mimics cosmetic-like items using product title and category heuristics. You can override mapping in `services/api.js`.
- For UI-only Google/Apple/Facebook buttons, no OAuth flow is implemented.

---

## 🧩 Implementation Notes

- **Navigation:** React Navigation with a simple stack and auth flow.
- **State:** Context API used for `AuthContext` (mocked auth) and `CartContext` (add/remove items).
- **Product list:** Home uses `FlatList` with `ProductCard` component.
- **Forms:** Basic form validation on Register (passwords match) and Login (non-empty). No real backend auth.
- **Images:** Product images come from DummyJSON `thumbnail` / `images` fields.

---

## 📸 Screenshots

<p align="center">
  <img src="screenshots/photo_2025-09-10_19-37-09.jpg" width="250" height="500" />
  <img src="screenshots/photo_2025-09-10_19-37-04.jpg" width="250" height="500" />
  <img src="screenshots/photo_2025-09-10_19-37-17.jpg" width="250" height="500" />
  <img src="screenshots/photo_2025-09-10_19-37-19.jpg" width="250" height="500" />
  <img src="screenshots/photo_2025-09-10_19-37-21.jpg" width="250" height="500" />
  <img src="screenshots/photo_2025-09-10_19-37-24.jpg" width="250" height="500" />
</p>

---

## ⏱ Time taken

Approximate time to build the starter project and UI: **4–8 hours** (varies depending on polishing, animations, and platform debugging).

---

## ✅ Assumptions

- This is a demonstration project — authentication is mocked/stored locally (AsyncStorage) and not production-ready.
- Payment/checkout flow is out of scope.
- Reviews and order history are mocked.
- You are using React Native CLI (not Expo). If you prefer Expo, let me know and I can convert the setup.

---

## ⚠ Known issues / Caveats

- Some DummyJSON products are not cosmetics — the app filters but not perfectly.
- On Windows, ADB connection issues can cause install failure (`An established connection was aborted by the software in your host machine`). Use `adb kill-server` / `adb start-server` and check firewall settings.
- Large image loads may cause jank on lower-end devices — consider FastImage or caching for production.

---

## 🔭 Next steps / Suggestions

- Add TypeScript for better dev DX and type safety.
- Add pagination for large product lists.
- Implement proper OAuth for social logins (Google / Apple) if required.
- Add unit tests & E2E tests (Detox).

---

## 📂 Deliverables included (suggested)

- `src` folder with screens, components, context, and navigation
- `App.js` bootstrapping auth provider and navigation
- `README.md` (this file)

---

If you'd like, I can now generate the full `src/` code files (components, contexts, screens, navigation and `App.js`) in the project — tell me to **generate the app code** and I will create the files for you.

