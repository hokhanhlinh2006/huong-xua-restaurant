# HƯƠNG XƯA – Frontend Prototype

React, TypeScript, Vite, Tailwind CSS and React Router prototype. The UI uses mock services/localStorage only; it does not call the Spring Boot API or PostgreSQL.

## Run locally

```bash
cd frontend
npm install
npm run dev
```

Vite prints the local URL (normally `http://localhost:5173`). Stop the server with `Ctrl+C`.

## Demo access

Open **Đăng nhập** and choose one of the clearly labeled demo roles: CUSTOMER, STAFF or ADMIN. Any demo email/password is accepted. This is not authentication or authorization for production.

## Prototype notes

- The homepage is being reviewed as a design prototype: forest green, champagne gold, warm ivory and Cormorant Garamond; customer and admin route layouts are not part of this review stage.
- The supplied hero concept is cropped to its food-and-setting portion at `src/assets/hero/hero-meal-concept.jpg`; the embedded concept lettering and logo are excluded. Hero copy and the lotus lockup are rendered separately with HTML and SVG.
- The “Giới thiệu HƯƠNG XƯA” section uses the owner-supplied family-meal image, optimized as `src/assets/food/vietnamese-family-meal-intro.webp`; the original attachment is unchanged.
- The initial menu contains the 38 SRS v1.0 dishes across the exact 8 categories and uses demo prices.
- Cart, demo orders and admin edits persist in this browser's localStorage. **Đặt lại dữ liệu demo** in the admin menu restores the original menu and sample data.
- Dine-in table codes and checkout payment methods are labeled demo-only. There is no bank account, QR code, real payment, backend, LLM or verified allergy dataset.
- Admin dish/category editing is a mock interaction. Category hide/show is intentionally not implemented while the owner decision is pending.
- Homepage featured cards are labeled as illustrative; the owner has not selected official featured dishes.
- Homepage category images are representative editorial imagery, not claims about a specific dish. The five featured dishes use explicit placeholders until matching photos can be verified; appetizers, vegetables/sides, hot pot, and drinks/desserts also use pending category placeholders.
- Local food photographs are illustrative. The Rawpixel photographs were selected through Openverse and are CC0 1.0; the remaining photographs are from Unsplash. None imply that the depicted dish is an exact menu item.
- The lotus SVG and lockups are a proposed original design based on the written brief. The supplied concept's embedded logo is not reused as the standalone brand mark; owner review is still required.
