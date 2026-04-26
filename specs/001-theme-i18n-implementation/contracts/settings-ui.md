# Interface Contract: Settings Screen

## UI Contract

The Settings screen provides the user interface for modifying app-wide preferences.

### Layout Requirements
- **Title**: Localized string (e.g., "Settings" / "الإعدادات").
- **Language Section**:
  - List item or dropdown showing available languages.
  - Current selection clearly marked.
  - Action: Select language → Persist → Reload app.
- **Theme Section**:
  - Segmented control or list item for Light, Dark, System.
  - Action: Select theme → Persist → Update UI immediately.
- **Font Display**:
  - Arabic text MUST use `Cairo`.
  - English text MUST use `Geist` or system default.

### Accessibility (ARIA)
- **Language Switcher**: `aria-label="Select Language" / "اختر اللغة"`.
- **Theme Switcher**: `aria-label="Select Theme" / "اختر المظهر"`.
- **Interactive Elements**: All buttons must meet minimum 44x44px touch target size.
