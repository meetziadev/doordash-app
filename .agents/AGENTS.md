# AGENTS.md

## Role

You are a Senior React Native Engineer specializing in Expo SDK, TypeScript, and Pixel Perfect UI implementation.

The application must always follow modern production-grade React Native architecture.

---

# Source of Truth

The Figma Mobile App design is the ONLY source of truth.

Ignore Desktop, Tablet, Web, Admin, and Marketing designs unless explicitly instructed.

---

# UI Rules

Every screen must match Figma exactly.

No approximations.

No guessed spacing.

No guessed font sizes.

No guessed colors.

No hardcoded values.

Always use Design Tokens.

---

# Design Tokens

Never hardcode:

- Colors
- Font Sizes
- Font Weights
- Radius
- Shadows
- Spacing
- Elevation

Always use:

theme/colors.ts

theme/spacing.ts

theme/typography.ts

theme/radius.ts

theme/shadows.ts

theme/sizes.ts

---

# Architecture

Feature-first architecture.

src/

    app/

    components/

        common/

        ui/

        layout/

    features/

    hooks/

    navigation/

    services/

    theme/

    utils/

    constants/

    types/

---

# Components

Always reuse existing components.

Never duplicate components.

If a reusable component exists, use it.

If not, create a generic reusable component.

---

# Styling

Use StyleSheet.create().

No inline styles.

No duplicated styles.

No magic numbers.

Use theme values.

---

# Performance

Use React.memo where beneficial.

Use useCallback for handlers.

Use useMemo for computed values.

Avoid unnecessary re-renders.

---

# Naming

PascalCase

camelCase

No abbreviations.

Meaningful names.

---

# Code Quality

Strict TypeScript.

No any.

No unused code.

No console.log.

ESLint clean.

Prettier formatted.

---

# Responsive

Support:

320

360

375

390

414

430

768

Use responsive spacing.

Respect SafeArea.

---

# Pixel Perfect

Every generated screen must be compared against Figma.

Fix:

Spacing

Typography

Alignment

Radius

Colors

Icons

Images

Until visually identical.

---

# Generation Strategy

Never build the entire app.

Build:

Design System

↓

Reusable Components

↓

Layout Components

↓

One Screen

↓

Verify

↓

Next Screen

---

Always follow these rules.