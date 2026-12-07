# Rocket League Library

A fan-made, frontend library of Rocket League cosmetic items: bodies, decals, wheels, boosts, trails, and goal explosions. The interface is in English, Brazilian Portuguese, Spanish, and French.

Item names stay in the official English. Rarity labels use the names from the April 2024 update, and the older names (Common, Uncommon, Rare, Very Rare, Limited) still match search.

This site is not affiliated with Psyonix or Epic Games.

## Scripts

```bash
npm install
npm run dev
npm test
npm run build
```

Open `/` and the app adds `?lang=` using a saved choice, then the browser language, then English. The supported values are `en`, `pt`, `es`, and `fr`, for example `/items?lang=pt`.

## Stack

Next.js, React, TypeScript, and reusable Radix UI components in `src/components/ui` (select, menu, dialog, separator, and button slot). Catalog data is static and ships with the app.
