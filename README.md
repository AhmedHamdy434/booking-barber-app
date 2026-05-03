# 📱 Barber Booking Mobile App

The mobile application serves as the primary customer-facing interface, built with **React Native (Expo)** to deliver a buttery-smooth, native user experience. This app focuses on streamlining the booking process with clear, intuitive steps.

## 🚀 Capabilities & Features (What can you do?)

### 1. Smart Booking Flow
The application divides the booking process into a guided 3-step wizard (with a progress indicator):
- **Select Service**: Displays the available catalog of services (Haircut, Beard Trim, Skin Care, etc.), clearly indicating the **price** and exact **duration** of each.
- **Select Barber**: Shows a list of available barbers, allowing the user to pick their preferred professional.
- **Select Time Slot**:
  - Relies on a highly dynamic **Slot Generation Algorithm**.
  - The workday is divided into 15-minute intervals.
  - The app calculates the exact duration of the chosen service and asks: *"If the booking starts at this time, will it finish before the next scheduled appointment begins?"*
  - The UI completely prevents users from selecting conflicting or overlapping times.

### 2. Live Booking Status Tracking
Customers can track the lifecycle of their appointment in real-time as the admin processes it:
- 🟡 **Pending**: A newly created booking awaiting administrative approval.
- 🟢 **Confirmed**: The booking has been officially approved and locked in.
- 🔵 **Completed**: The service has been successfully fulfilled.
- 🔴 **Cancelled**: The booking was rejected by the admin or cancelled by the user.

### 3. Comprehensive Internationalization (i18n)
- Fully supports both **English** and **Arabic** using `react-i18next`.
- The entire layout dynamically switches directionality (RTL for Arabic, LTR for English) for a truly native feel in either language.

### 4. Dynamic Theming (Light/Dark Mode)
- Fully respects the device's system appearance settings.
- Features an OLED-optimized Dark Mode utilizing deep blacks and a premium Gold accent (`#d4af37`), alongside a clean Light Mode.

## 🛠️ Tech Stack & Architecture

Built with modern mobile standards to ensure maximum performance and offline resilience:
- **Framework**: React Native via [Expo](https://expo.dev/) (SDK 54).
- **Routing**: [React Navigation v7](https://reactnavigation.org/) powers the seamless transitions between Stacks and Tabs.
- **Date/Time Parsing**: `date-fns` is used extensively for reliable timezone and interval math.
- **Backend & Auth**: The `@supabase/supabase-js` client handles direct database subscriptions and secure authentication.
- **UI Assets**: `lucide-react-native` for scalable icons and `@expo-google-fonts/cairo` for pristine Arabic typography.

## ⚙️ Developer Setup Guide

1. **Install Dependencies**:
   ```bash
   npm install
   ```
2. **Environment Configuration**:
   Create a `.env` file in the project root and add your Supabase credentials:
   ```env
   EXPO_PUBLIC_SUPABASE_URL=...
   EXPO_PUBLIC_SUPABASE_ANON_KEY=...
   ```
3. **Start the Packager**:
   ```bash
   npx expo start
   ```
   *Scan the generated QR code using the Expo Go app on your physical device or run it on a simulator.*

## 🛡️ Double-Booking Protection
While the frontend UI actively prevents selecting overlapping time slots, a secondary, absolute layer of protection exists in the Supabase database. A custom SQL `Trigger` intercepts incoming inserts and programmatically blocks any booking that overlaps chronologically with an existing appointment for the same barber.
