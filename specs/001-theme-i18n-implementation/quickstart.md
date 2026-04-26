# Quickstart: Working with Themes and i18n

## Adding a New Translation
1. Open `i18n/ar.json` and `i18n/en.json`.
2. Add the new key-value pair in both files.
3. Use the `useTranslation` hook in your component:
   ```tsx
   const { t } = useTranslation();
   return <Text>{t('common.welcome')}</Text>;
   ```

## Adding Theme-Specific Styles
We use standard React Native `StyleSheet`. Use the `useTheme` hook to access current theme colors.

```tsx
const { colors } = useTheme();

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
  },
  text: {
    color: colors.text,
  }
});
```

## Referencing Brand Colors
Refer to `MOBILE_SPEC.md` for the exact hex codes. These should be defined in your Tailwind config or a `constants/colors.ts` file.

- **Primary**: `colors.primary` (#c5a059 in light, #d4af37 in dark).
- **Background**: `colors.background` (#fafafa in light, #0a0a0a in dark).
