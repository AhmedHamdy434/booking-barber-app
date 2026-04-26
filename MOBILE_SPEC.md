# React Native Mobile Design Specification 📱

This document outlines the design system, color palette, and internationalization rules to maintain brand identity between the Web Dashboard and the Mobile Application.

## 1. Brand Identity & Colors 🎨
The identity is based on a **Premium Gold/Tan** accent with deep blacks and clean grays.

### Light Mode
- **Primary (Accent):** `#c5a059` (Gold)
- **Background:** `#fafafa`
- **Card/Surface:** `#ffffff`
- **Foreground (Text):** `#1a1a1a`
- **Muted Text:** `#737373`
- **Border:** `#e5e5e5`
- **Destructive:** `#ef4444`

### Dark Mode (OLED Optimized)
- **Primary (Accent):** `#d4af37` (Bright Gold)
- **Background:** `#0a0a0a` (Pure Black)
- **Card/Surface:** `#141414` (Dark Gray)
- **Foreground (Text):** `#e5e5e5`
- **Muted Text:** `#a3a3a3`
- **Border:** `#262626`
- **Destructive:** `#ef4444`

---

## 2. Typography ✍️
Maintain the same font identity across mobile:

- **Arabic Font:** `Cairo` (Available via Google Fonts / Expo Fonts)
- **English Font:** `Geist` or System Default Sans-serif.
- **Base Size:** 16px for body text.

---

## 3. Implementation Guide (React Native) 🛠️

### Theme Configuration
```typescript
export const theme = {
  light: {
    colors: {
      primary: '#c5a059',
      background: '#fafafa',
      surface: '#ffffff',
      text: '#1a1a1a',
      muted: '#737373',
      border: '#e5e5e5',
    }
  },
  dark: {
    colors: {
      primary: '#d4af37',
      background: '#0a0a0a',
      surface: '#141414',
      text: '#e5e5e5',
      muted: '#a3a3a3',
      border: '#262626',
    }
  }
};
```

### Internationalization (i18n) & RTL
- **Library:** Use `i18next` and `react-i18next`.
- **RTL Support:** Use `I18nManager.forceRTL(true)` when Arabic is selected.
- **Translation Keys:** Keep keys identical to the web version for consistency.

---

## 4. UI/UX Recommendations for Mobile 📱
1. **Interactive Elements:** Use the `Primary Gold` for CTA (Call to Action) buttons. Ensure text on gold buttons is dark (`#0a0a0a`) for high contrast.
2. **Spacing:** Use a base 4px/8px grid system.
3. **Animations:** Implement subtle transitions (300ms) for theme switching, similar to the dashboard.
4. **Icons:** Use `Lucide-React-Native` to match the web dashboard icons.
