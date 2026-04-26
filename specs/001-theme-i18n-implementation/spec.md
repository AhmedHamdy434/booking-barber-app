# Feature Specification: Theme & Internationalization Implementation

**Feature Branch**: `001-theme-i18n-implementation`  
**Created**: 2026-04-26  
**Status**: Draft  
**Input**: User description: "Add light mode and dark mode with the colors from MOBILE_SPEC.md, and convert the entire app to Arabic and English (RTL/LTR), with Arabic as the default language."

## Clarifications

### Session 2026-04-26
- Q: Should the app reload on language change to handle RTL layout? → A: Automatic app reload on language change (Option A).
- Q: What is the fallback for missing translation keys? → A: Fallback to Arabic (primary language) (Option A).
- Q: Where should the theme and language switchers be located? → A: Dedicated "Settings" screen (Option A).
- Q: Should the app sync with the system theme? → A: System Default (initial) + Manual overrides (Option A).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Theme Switching (Priority: P1)

As a user, I want to switch between light and dark modes so that I can use the app comfortably in different lighting conditions.

**Why this priority**: Core visual requirement from MOBILE_SPEC.md and essential for user comfort.

**Independent Test**: User navigates to the Settings screen and toggles theme; app background and text colors update immediately without restart.

**Acceptance Scenarios**:

1. **Given** the app is in Light Mode, **When** I toggle to Dark Mode, **Then** the background becomes `#0a0a0a` and primary accents become `#d4af37`.
2. **Given** the app is in Dark Mode, **When** I toggle to Light Mode, **Then** the background becomes `#fafafa` and primary accents become `#c5a059`.
3. **Given** the "System Default" setting is active, **When** I change my OS theme to Dark, **Then** the app automatically switches to Dark Mode.

---

### User Story 2 - Language Switching & RTL (Priority: P1)

As a user, I want to switch between Arabic and English so that I can use the app in my preferred language.

**Why this priority**: Essential for the target market and accessibility.

**Independent Test**: User selects "English" in language settings on the Settings screen; all text translates to English and layout flips to Left-to-Right (LTR).

**Acceptance Scenarios**:

1. **Given** the app is in Arabic, **When** I switch to English, **Then** all UI text is translated, the layout direction becomes LTR, and the app performs an automatic reload to apply layout changes.
2. **Given** the app is in English, **When** I switch to Arabic, **Then** all UI text is translated, the layout direction becomes RTL, and the app performs an automatic reload to apply layout changes.

---

### User Story 3 - Default Arabic Experience (Priority: P2)

As a new user, I want the app to open in Arabic by default so that it matches my primary language expectations.

**Why this priority**: Aligns with the "Arabic as default" requirement.

**Independent Test**: Delete app data/reinstall; launch app; verify it starts in Arabic with RTL layout.

**Acceptance Scenarios**:

1. **Given** a fresh install, **When** the app launches for the first time, **Then** the language is set to Arabic and the layout is RTL.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST support Light and Dark themes as defined in `MOBILE_SPEC.md`.
- **FR-002**: System MUST persist theme preference across app restarts.
- **FR-003**: System MUST support Arabic and English languages.
- **FR-004**: System MUST default to Arabic on first launch.
- **FR-005**: System MUST persist language preference across app restarts.
- **FR-006**: System MUST automatically adjust layout direction (RTL/LTR) based on the selected language.
- **FR-007**: System MUST use the `Cairo` font for Arabic and `Geist` (or system default) for English.
- **FR-008**: System MUST perform an automatic app reload (using `Updates.reloadAsync` or similar) when switching between languages that change the layout direction.
- **FR-009**: System MUST use Arabic as the fallback language for any missing translations in English.
- **FR-010**: System MUST provide a dedicated "Settings" screen accessible via the main navigation to host theme and language controls.
- **FR-011**: System MUST allow users to choose between "System Default", "Light", and "Dark" theme modes.

### Key Entities

- **UserPreferences**: Represents the local storage entity for theme (light/dark/system) and language (ar/en) settings.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of UI text is extracted into translation files.
- **SC-002**: Theme switching completes in under 300ms (including animations).
- **SC-003**: Layout direction correctly flips for all navigation and content elements upon language change.
- **SC-004**: System correctly handles system-level theme changes when "System Default" is selected.

## Assumptions

- Arabic is the primary language and will be used as the base for all RTL calculations.
- `i18next` and `react-i18next` will be used as the translation framework.
- Theme switching will be handled via a global context or theme provider.
- Initial translations will be provided for common UI elements (Home, Bookings, Settings, etc.).
