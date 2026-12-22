# Rashy Furnitures & Interior

Inspired by you, designed by Rashy.

## Customizing Content

- **Change the WhatsApp number**: Edit `WHATSAPP_NUMBER`, `DISPLAY_PHONE`, and `DISPLAY_PHONE_INTL` in `src/utils/whatsapp.ts` (one place updates every button, footer link, and form across the site).
- **Edit furniture products**: Update the `PRODUCTS` array in `src/data/products.ts`.
- **Edit portfolio projects & case study**: Update `FEATURED_CASE_STUDY` and `PROJECTS` in `src/data/projects.ts`.
- **Edit services, process steps & trust pillars**: Update `src/data/services.ts`.
- **Edit showrooms, testimonials & material swatches**: Update `src/data/siteConfig.ts`.
- **Add images**: Place image files in `src/assets/images/` and reference them as `/src/assets/images/<filename>.jpg`. Vite copies `src/assets/` into `dist/src/assets/` on production builds.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```
