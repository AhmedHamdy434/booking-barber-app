# Implementation Plan: Theme & Internationalization Implementation

**Branch**: `001-theme-i18n-implementation` | **Date**: 2026-04-26 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `specs/001-theme-i18n-implementation/spec.md`

## Summary

Implement a robust theme switching system (Light/Dark/System) and full internationalization (Arabic/English) for the booking app. This involves setting up `i18next` for translations, configuring a custom `ThemeProvider` with standard `StyleSheet` for dynamic styling, and ensuring proper RTL layout handling with automatic app reloads.

## Technical Context

**Language/Version**: TypeScript 5.9, React 19.1.0, React Native 0.81.5
**Primary Dependencies**: `expo`, `i18next`, `react-i18next`, `lucide-react-native`
**Storage**: `@react-native-async-storage/async-storage`
**Testing**: Jest (Unit tests for i18n and theme logic)
**Target Platform**: iOS and Android (Expo)
**Project Type**: mobile-app
**Performance Goals**: Theme switching transitions < 300ms
**Constraints**: Arabic default, RTL-first layout, OLED-optimized dark mode
**Scale/Scope**: App-wide (all screens and components)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **I. Premium Design & OLED Optimized**: Plan uses colors `#c5a059` (light), `#d4af37` (dark) and `#0a0a0a` (pure black) as required.
- **II. Internationalization & RTL-First**: Plan utilizes `i18next` and `I18nManager` with `Updates.reloadAsync` for reliable RTL handling.
- **IV. Accessibility & High Contrast**: Plan includes mandatory localized `aria-label` for all interactive elements in the Settings screen.
- **V. Scalable & Reactive Data Layer**: Plan uses a central Theme/I18n Provider to manage state across the app.

## Project Structure

### Documentation (this feature)

```text
specs/001-theme-i18n-implementation/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
│   └── settings-ui.md   # Settings screen contract
└── tasks.md             # Phase 2 output (future)
```

### Source Code (repository root)

```text
src/
├── components/
│   └── common/
│       └── ThemeProvider.tsx
├── constants/
│   └── theme.ts
├── i18n/
│   ├── index.ts
│   ├── ar.json
│   └── en.json
├── screens/
│   └── SettingsScreen.tsx
└── utils/
    └── storage.ts
```

**Structure Decision**: Standard React Native feature-based structure within `src/` (or root as per existing repo layout). Since the repo has root-level folders (`components`, `screens`, `utils`), I will follow that pattern.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| App Reload | Necessary for RTL layout consistency in RN | Dynamic direction changes without reload are unstable in many RN components |
