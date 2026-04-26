<!--
Sync Impact Report:
- Version change: N/A → 1.0.0
- List of modified principles: All (initialized from template placeholders)
- Added sections: Core Principles, Technology Stack & Constraints, Development Workflow
- Removed sections: None
- Templates requiring updates:
  - .specify/templates/plan-template.md (✅ updated)
  - .specify/templates/spec-template.md (✅ updated)
  - .specify/templates/tasks-template.md (✅ updated)
- Follow-up TODOs: None
-->

# Booking App (Barbershop) Constitution

## Core Principles

### I. Premium Design & OLED Optimized
Every UI component must adhere to the "Premium Gold/Tan" aesthetic (Primary: #c5a059 in light, #d4af37 in dark). Dark mode must use pure black (#0a0a0a) for OLED optimization. Use Lucide icons and ensure subtle 300ms animations for all transitions to maintain a premium feel.

### II. Internationalization & RTL-First
The application is dual-language (Arabic/English). Arabic is the primary market focus; thus, RTL support must be first-class. Every text element must use `i18next` keys. Arabic views must use the `Cairo` font and ensure proper layout direction using `I18nManager`.

### III. Conflict-Free Scheduling (NON-NEGOTIABLE)
Integrity of the booking schedule is paramount. The system MUST prevent overlapping appointments by calculating service durations and checking against existing bookings. This validation must occur both in the UI (blocking selection) and in Supabase (database constraints/triggers).

### IV. Accessibility & High Contrast
Accessibility is a core requirement, not an afterthought. Every interactive element MUST have a localized `aria-label`. Maintain high contrast ratios, particularly for Gold text on Dark backgrounds, ensuring a WCAG-compliant experience for all users.

### V. Scalable & Reactive Data Layer
Use Supabase for all persistence and TanStack Query for state management. All mutations MUST trigger appropriate cache invalidations or optimistic updates to ensure the UI reflects the latest state without manual refreshes.

## Technology Stack & Constraints

- **Framework**: Expo (React Native) with TypeScript.
- **Styling**: NativeWind (Tailwind CSS) for consistent, utility-first styling.
- **Navigation**: React Navigation (Native Stack & Bottom Tabs).
- **Backend**: Supabase (PostgreSQL + Auth + Realtime).
- **Icons**: Lucide-React-Native for all iconography.

## Development Workflow

- **Testing Discipline**: Logic-heavy utility functions (especially scheduling and overlap detection) MUST have unit tests.
- **Semantic Structure**: Maintain a strict, sequentially-descending heading hierarchy (H1-H3) in all screens.
- **Principle Compliance**: Every feature implementation must begin with a "Constitution Check" in the implementation plan.

## Governance

- This constitution supersedes all other documentation and individual preferences.
- Amendments require a MINOR or MAJOR version bump and a corresponding Sync Impact Report.
- Versioning follows Semantic Versioning rules.

**Version**: 1.0.0 | **Ratified**: 2026-04-26 | **Last Amended**: 2026-04-26
