# NIBA Hardware online store

Online store for NIBA Hardware (Showroom, Nirolhu Magu, Malé). Plain HTML and JavaScript with no build step, hosted on Netlify, with Supabase for the database, admin sign-in and photo storage.

## What's in this folder

- `index.html`: the whole store. It has the shop, cart, checkout, sign-in, the "Get the app" popup, ad spaces and the Admin area (dashboard, orders, products, categories, ads, settings).
- `config.js`: the Supabase project URL and publishable key. Both are meant to be public. Never put the secret or service_role key here.
- `img/`: product, category and banner photos.
- `supabase/setup.sql`: tables, access rules, the order function and the photo bucket. Run it once in the Supabase SQL Editor.
- `supabase/seed.sql`: the starting catalog (8 categories, 19 products and the shop settings).
- `seed/`: the same starting data as JSON, plus 10 sample orders that aren't loaded.
- `netlify.toml`: Netlify settings. It keeps `supabase/` and `seed/` off the public site.

## How the data is protected

- Anyone can read categories, products, ads and shop settings.
- Only admins can change them, read orders or upload photos. An admin is a Supabase Auth user whose email is in the `admins` table.
- Customers place orders through `place_order()`. It takes prices and the delivery fee from the database, checks the details, lowers stock and gives the order number (NH-100001, NH-100002, and so on).
- "My orders" uses `my_orders()`. For a mobile number, it shows only the order number, date, status, item count and total.

## Setting up

1. Create a Supabase project. In the SQL Editor, run `supabase/setup.sql` and then `supabase/seed.sql`.
2. Go to Authentication → Users → Add user. Enter the admin email and a strong password, and tick "Auto confirm user". Then run:
   `insert into public.admins (email) values ('the-admin-email') on conflict do nothing;`
3. Put the project URL and publishable key in `config.js`.
4. Deploy the folder to Netlify. No build command is needed.

## Still to do for a full launch

- Card payments need a bank payment gateway (BML or MIB). Until then, the card option shows "Coming soon" and the database accepts only bank transfer and cash.
- Google and eFaas sign-in need apps registered for the store's web address.
- Ewity POS stock sync needs API access from Ewity and a small server part (for example Netlify Functions).
- Anyone can place an order, so watch for fake orders. Add a captcha or rate limit if they become a problem.

## Ad sizes used

| Space | Computer | Phone |
|---|---|---|
| Top banner | 728 × 90 | 320 × 50 |
| Middle billboard | 970 × 250 | 300 × 250 |
| Between sections | 728 × 90 | 320 × 100 |
| Shop sidebar | 300 × 600 | hidden |
| Left and right rails | 160 × 600 | hidden |
| Above footer | 728 × 90 | 320 × 50 |
