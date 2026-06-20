# LUXE Commerce — Frontend (Modular Structure)

A dark, editorial-styled ecommerce frontend built with React + Vite — Login, Sign Up, Shop, Cart, Checkout/Payment, and Order management, fully validated and organized into a clean, scalable folder structure.

This version runs **entirely standalone** — all data (products, cart, orders) is held in local React state, so there's no backend required. Just install and run.

---

## Requirements

- Node.js 18 or newer
- npm 9 or newer

---

## Setup

```bash
npm install
npm run dev
```

Open **http://localhost:5173**. Log in with:

```
Email:    demo@luxe.com
Password: password
```

---

## Folder Structure

```
src/
│
├── components/
│   ├── common/
│   │   ├── Btn.jsx               ← Reusable button (primary/ghost/danger/dark variants)
│   │   ├── Input.jsx              ← Validated input/select field with success/error states
│   │   ├── Badge.jsx               ← Small pill/tag component
│   │   ├── GlobalError.jsx          ← Shared error banner for forms
│   │   └── PasswordStrength.jsx      ← Password strength meter (signup page)
│   │
│   └── layout/
│       ├── Navbar.jsx              ← Top nav bar (shown once logged in)
│       └── AuthShell.jsx            ← Shared wrapper/frame for Login & Signup
│
├── pages/
│   ├── auth/
│   │   ├── LoginPage.jsx
│   │   └── SignupPage.jsx
│   │
│   ├── shop/
│   │   └── ShopPage.jsx            ← Product grid, search, category filters
│   │
│   ├── cart/
│   │   └── CartPage.jsx             ← Cart items, quantity controls, order summary
│   │
│   ├── payment/
│   │   └── PaymentPage.jsx           ← Card/PayPal/Apple Pay, shipping address, validation
│   │
│   └── orders/
│       └── OrdersPage.jsx            ← Order history with expandable status timeline
│
├── data/
│   ├── products.js                  ← Product catalog (8 sample items)
│   └── categories.js                 ← Category list + country list
│
├── styles/
│   ├── theme.js                      ← Shared color tokens (imported by every component)
│   └── global.css                     ← Fonts, resets, keyframe animations
│
├── utils/
│   └── helpers.js                     ← Validation engine (V rules), formatters
│
└── App.jsx                            ← Root component — routes between pages, owns cart/order state
```

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local dev server with hot reload |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Features

- **Login / Sign Up** — full client-side validation: email format, password strength meter, confirm-password match, required terms checkbox, inline success/error states on every field
- **Shop** — product grid with live search, category filters, add-to-cart with toast confirmation
- **Cart** — quantity steppers, remove items, free-shipping threshold messaging, running order summary
- **Checkout / Payment** — card / PayPal / Apple Pay selector, auto-formatting card number & expiry (MM/YY), expiry-date validation, full shipping address form with country dropdown
- **Orders** — expandable order history cards with a visual status timeline (Processing → Shipped → Delivered)
- Centralized validation engine (`utils/helpers.js`) reused across Login, Signup, and Payment forms
- Centralized theme tokens (`styles/theme.js`) so colors stay consistent across every component

---

## Customizing

- **Colors** — edit `src/styles/theme.js`; every component imports from this single file.
- **Products** — edit `src/data/products.js`.
- **Categories / Countries** — edit `src/data/categories.js`.
- **Validation rules** — edit the `V` object in `src/utils/helpers.js`.

---

## Connecting to a real backend

This version uses local component state (`App.jsx`) for cart/orders/auth instead of API calls, so it runs without any server. If you want it wired to a backend (e.g. a .NET Web API with JWT auth, Stripe payments, and a database), that's a separate integration — happy to provide that version as well if needed.
