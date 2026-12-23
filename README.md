# Gateway Fish & Chicken — React app

A responsive restaurant landing page built with React, TypeScript, Vite, Tailwind CSS v4, Radix UI primitives, and Lucide icons.

## Requirements
- Node.js 20.19+ (or 22.12+)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Included
- Responsive navigation with mobile menu
- Hero section with video background and fallbacks
- Filterable menu and item detail dialog
- Cart drawer with item removal and subtotal calculation
- Reservation request form with confirmation state
- Contact details and footer

## Notes
The reservation form currently confirms the request in the browser only. Cart checkout is a clearly marked placeholder. Connect a reservation/order API and replace the sample business contact details before deploying this as a real restaurant site.
