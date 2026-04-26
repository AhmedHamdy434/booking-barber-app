# Research: Theme & Internationalization Implementation

## Decision: Theme Implementation Strategy
- **Choice**: Use a custom `ThemeProvider` with standard React Native `StyleSheet`.
- **Rationale**: Standard `StyleSheet` provides maximum control and performance without the overhead of additional styling libraries. We will use a context-based approach to inject theme objects (light/dark) into components.
- **Alternatives considered**: NativeWind (rejected by user preference).

## Decision: Internationalization & RTL Strategy
- **Choice**: `i18next` + `react-i18next` + `expo-updates` for reload.
- **Rationale**: `i18next` is the industry standard for React. To handle RTL correctly in React Native, the app MUST be reloaded after setting `I18nManager.forceRTL(true)`. `expo-updates` provides `reloadAsync()` which is the cleanest way to do this in Expo.
- **Alternatives considered**: Local state-only i18n (doesn't handle system-level RTL components correctly).

## Decision: Persistent Storage
- **Choice**: `@react-native-async-storage/async-storage`.
- **Rationale**: Standard, lightweight storage for key-value pairs like `theme` and `language`.
- **Alternatives considered**: `react-native-mmkv` (faster, but requires native modules which can be tricky in some Expo setups; Async Storage is safer and sufficient for this scale).

## Best Practices
- **Font Handling**: Ensure `Cairo` is pre-loaded in `App.tsx` or using `expo-font`.
- **Translation Keys**: Use hierarchical keys (e.g., `settings.language.title`) for better organization.
- **RTL Layout**: Use `flex-start`/`flex-end` instead of `left`/`right` where possible, or rely on NativeWind's RTL support.
