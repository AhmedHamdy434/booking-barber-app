# Data Model: Theme & i18n Preferences

## UserPreferences (Local Storage)

Stores the user's customized application settings.

| Field | Type | Description | Validation |
|-------|------|-------------|------------|
| `theme` | `enum` | Current UI theme mode | `system` \| `light` \| `dark` |
| `language` | `enum` | Current app language | `ar` \| `en` |
| `isRTL` | `boolean` | Derived from language | Always `true` for `ar`, `false` for `en` |

## State Management (React Context)

The `ThemeContext` and `I18nContext` will manage the reactive state in-memory.

```typescript
interface ThemeState {
  mode: 'system' | 'light' | 'dark';
  currentTheme: 'light' | 'dark'; // Resolved theme
  setMode: (mode: 'system' | 'light' | 'dark') => void;
}

interface I18nState {
  locale: 'ar' | 'en';
  setLocale: (locale: 'ar' | 'en') => Promise<void>; // Triggers reload if direction changes
}
```
