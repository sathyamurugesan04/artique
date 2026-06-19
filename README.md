# Artique — Local Artisans Discovery Platform

A responsive front-end prototype built with **HTML5**, **Bootstrap 5**, and **vanilla JavaScript**.

## Pages

| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Hero, stats, how it works, featured artisans |
| Auth (new) | `auth.html` | Sign-in + registration (localStorage session) |
| Login (legacy) | `login.html` | Sign-in form (demo redirects to dashboards) |
| Dashboard Hub | `dashboard.html` | Choose user/artisan/admin spaces |
| User Dashboard | `user-dashboard.html` | Orders, wishlist, recommendations |
| Artisan Dashboard | `artisan-dashboard.html` | Inventory, orders, notifications |
| Discovery Marketplace | `marketplace.html` | Search, filters, product grid, gallery |
| Workshop Booking | `booking.html` | Workshop list + booking form |
| Cart | `cart.html` | Cart, quantities, checkout (demo) |
| Orders | `orders.html` | Order history + tracking (demo) |
| Messages | `messages.html` | Customer–artisan chat UI (demo) |
| Product Management | `product-management.html` | Inventory CRUD (demo) |
| Community | `community.html` | Blog + event announcements (demo) |
| Contact | `contact.html` | Contact info + message form |
| Admin Panel | `admin.html` | Moderation + featured + metrics (demo) |

## Features

- **Search & filter** — Marketplace search by name/artisan, category filter, sort by price/rating
- **Responsive UI** — Mobile-first layout with Bootstrap grid
- **Product gallery** — Click-to-expand lightbox on marketplace
- **Dark mode** — Toggle in navbar; preference saved in `localStorage`
- **Cart & orders** — Add to cart, checkout, order tracking (demo in `localStorage`)
- **Wishlist** — Heart icon saves items (demo in `localStorage`)
- **Multi-language** — English + தமிழ் toggle (basic UI strings)
- **Role dashboards** — User/Artisan/Admin demo dashboards

## Run locally

Open `index.html` in your browser, or use a simple server:

```bash
# Python
python -m http.server 8080

# Node (if npx available)
npx serve .
```

Then visit `http://localhost:8080`

## Project structure

```
project/
├── index.html
├── login.html
├── dashboard.html
├── auth.html
├── user-dashboard.html
├── artisan-dashboard.html
├── marketplace.html
├── booking.html
├── cart.html
├── orders.html
├── messages.html
├── product-management.html
├── community.html
├── contact.html
├── css/style.css
├── js/
│   ├── main.js
│   ├── app.js
│   ├── components.js
│   ├── marketplace.js
│   └── booking.js
└── README.md
```

## Tech stack

- [Bootstrap 5.3](https://getbootstrap.com/)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- Google Fonts: DM Sans + Playfair Display
- Unsplash images (CDN)

This is a **static demo** — no backend. Forms show toast notifications and optional redirects for demonstration.
