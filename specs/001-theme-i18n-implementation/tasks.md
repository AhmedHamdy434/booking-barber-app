# Tasks: Theme & Internationalization Implementation

**Input**: Design documents from `specs/001-theme-i18n-implementation/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/settings-ui.md

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create project structure for i18n and providers in `src/i18n/` and `src/components/common/`
- [x] T002 Install dependencies: `i18next`, `react-i18next`, `@react-native-async-storage/async-storage`, `expo-updates`
- [x] T003 [P] Configure global theme object and types in `src/constants/theme.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

- [x] T004 Implement storage utilities for theme and language in `src/utils/storage.ts`
- [x] T005 Create `ThemeContext` and `ThemeProvider` in `src/components/common/ThemeProvider.tsx`
- [x] T006 Setup `i18next` configuration and `I18nContext` in `src/i18n/index.ts`
- [x] T007 [P] Configure `Cairo` and `Geist` fonts in `App.tsx`

**Checkpoint**: Foundation ready - theme and i18n state management available app-wide.

---

## Phase 3: User Story 1 - Theme Switching (Priority: P1) 🎯 MVP

**Goal**: Allow users to switch between Light, Dark, and System modes with OLED optimization.

**Independent Test**: Navigate to Settings, change theme, verify colors update immediately to match `MOBILE_SPEC.md`.

### Implementation for User Story 1

- [x] T008 [P] [US1] Define theme constants (`#c5a059`, `#d4af37`, `#0a0a0a`) in `src/constants/theme.ts`
- [x] T009 [US1] Implement theme persistence logic in `ThemeProvider.tsx`
- [x] T010 [US1] Create Settings screen skeleton with Theme selection in `src/screens/SettingsScreen.tsx`
- [x] T011 [US1] Add 300ms transition animations for theme switching in `ThemeProvider.tsx`
- [x] T012 [US1] Update `App.tsx` to wrap the application in `ThemeProvider`

**Checkpoint**: User Story 1 functional - theme switching works and persists.

---

## Phase 4: User Story 2 - Language Switching & RTL (Priority: P1)

**Goal**: Support Arabic and English with proper RTL layout flipping and automatic app reload.

**Independent Test**: Switch to English, verify layout is LTR and text is translated. Switch to Arabic, verify layout is RTL.

### Implementation for User Story 2

- [x] T013 [P] [US2] Create translation files `src/i18n/ar.json` and `src/i18n/en.json` with initial keys
- [x] T014 [US2] Implement language switching logic with `I18nManager.forceRTL` and `Updates.reloadAsync` in `I18nContext`
- [x] T015 [US2] Add Language selection section to `src/screens/SettingsScreen.tsx`
- [x] T016 [US2] Extract hardcoded UI text from Home and Bookings screens into translation files
- [x] T017 [US2] Implement Arabic fallback logic for English translations in `i18n/index.ts`

**Checkpoint**: User Story 2 functional - multi-language support with RTL is complete.

---

## Phase 5: User Story 3 - Default Arabic Experience (Priority: P2)

**Goal**: Ensure the app defaults to Arabic on first launch for a localized experience.

**Independent Test**: Clear app data, launch, verify Arabic is selected and RTL is active.

### Implementation for User Story 3

- [x] T018 [US3] Implement first-launch detection and Arabic default setting in `src/i18n/index.ts`
- [x] T019 [US3] Validate RTL layout direction on first launch in `App.tsx`

**Checkpoint**: User Story 3 functional - app defaults to Arabic.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Accessibility, documentation, and final refinements.

- [x] T020 [P] Add localized `aria-label` attributes to all switchers in `src/screens/SettingsScreen.tsx`
- [x] T021 Audit and fix heading hierarchy (H1-H3) across all screens for SEO/Accessibility
- [x] T022 [P] Update `MOBILE_SPEC.md` or `quickstart.md` with implementation details
- [x] T023 Run final validation ofSC-001 through SC-004 metrics

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies.
- **Foundational (Phase 2)**: Depends on Phase 1.
- **User Stories (Phase 3+)**: Depend on Phase 2. US1 and US2 can proceed in parallel once foundational providers are ready.
- **Polish (Final Phase)**: Depends on all user stories being complete.

### Within Each User Story

- Providers/Context logic before UI components.
- Persistence logic before Settings screen implementation.

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (Theme part)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Verify theme switching works perfectly.

### Incremental Delivery

1. Add User Story 2 (Language) once Theme is stable.
2. Add User Story 3 (Defaults) as a final refinement.
