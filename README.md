# NIBA Hardware online store

Online store for NIBA Hardware (Showroom, Nirolhu Magu, Malé).

## What's in this folder

- `index.html` – the whole store: shop, cart, checkout, sign-in, Get the app popup, ad spaces and the Admin area (dashboard, orders, products, categories, ads, settings).
- `img/` – product, category and banner photos cut from the NIBA posters.
  - `c_*.jpg` – category photos
  - `p_*.jpg` – product photos
  - `hero.jpg` – main home page banner
- `seed/` – the starting data as JSON files: 8 categories, 19 products, shop settings and 10 sample orders marked "(sample)".

## Admin sign-in

- Email: fageel@gmail.com
- Password: 1234 (change it in Admin → Settings, and use a stronger one)

## Important before moving it to your own website

This version is built to run inside Claude. These parts use Claude's built-in storage and won't work on another host until they're connected to a real database (for example Supabase or Firebase):

- products, categories, settings and ads saved from Admin
- customer orders and transfer slips
- photo uploads in Admin

Without that connection, the page still opens and shows the built-in products and photos, but nothing can be saved.

Also still to do for a real launch:

- Google and eFaas sign-in need a registered app on your own website address.
- Card payments need a bank payment gateway (BML or MIB).
- Admin sign-in should move to a server, because the check runs in the page.
- Ewity POS stock sync needs API access from Ewity and a small server part (for example Netlify Functions).

## Ad sizes used

| Space | Computer | Phone |
|---|---|---|
| Top banner | 728 × 90 | 320 × 50 |
| Middle billboard | 970 × 250 | 300 × 250 |
| Between sections | 728 × 90 | 320 × 100 |
| Shop sidebar | 300 × 600 | hidden |
| Left and right rails | 160 × 600 | hidden |
| Above footer | 728 × 90 | 320 × 50 |
