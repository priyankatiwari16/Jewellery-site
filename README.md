# Priyanka Jewellery 💍

A Tanishq-style jewellery storefront built in **React + Vite + Tailwind**, with a
**Google Sheet** as the backend for customer login/signup and enquiries.

- **Business:** Priyanka Jewellery
- **Address:** Pandri Bus Stand, Behind Shyam Plaza, Raipur (Chhattisgarh)
- **Phone / WhatsApp:** 6265766711
- **Theme:** Deep maroon + gold (Tanishq-inspired)

---

## Features

- 🏠 Home with hero, category circles, offers strip, bestsellers, bridal banner, new arrivals
- 💎 **12 jewellery categories** (Rings, Earrings, Necklaces, Pendants, Mangalsutra, Bangles,
  Bracelets, Chains, Nose Pins, Kada, Gold Coins, Jewellery Sets) with dummy product images
- 🔎 Search + filters (category, price, sort) on the shop page
- 🛍️ Cart + ❤️ Wishlist (saved in the browser), WhatsApp enquiry checkout
- 👤 **Login / Register** — customer data is saved to a **Google Sheet**
- 📩 Contact / Book-Appointment form → saved to the **Enquiries** sheet, plus map & WhatsApp
- 📱 Fully responsive

> Images are elegant SVG placeholders (see `src/components/ProductImage.jsx`). Replace them
> with real product photos any time — nothing else needs to change.

---

## 1. Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

Until the Google Sheet is connected the app runs in **demo mode** — you can log in with
`admin` / `admin123` to preview the account area.

---

## 2. Connect the Google Sheet (login + enquiries)

**Step 1 — Create the sheet**
1. `npm run gen-db` (already run once — creates `Priyanka-Jewellery-Database.xlsx`).
2. Upload that file to Google Drive → open it → **File → Save as Google Sheets**.
3. Copy the **Spreadsheet ID** from the URL (the long id between `/d/` and `/edit`).

**Step 2 — Deploy the backend**
1. In the sheet: **Extensions → Apps Script**.
2. Delete any code, paste all of `google-apps-script/Code.gs`, Save.
3. **Deploy → New deployment → Web app**
   - *Execute as:* **Me**
   - *Who has access:* **Anyone**  ← (NOT "Anyone within …", that breaks it)
4. Copy the **/exec Web App URL**.

**Step 3 — Point the app at your sheet**
1. Copy `.env.example` to **`.env`**.
2. Fill in:
   ```
   VITE_APPSCRIPT_URL=<your /exec URL>
   VITE_SPREADSHEET_ID=<your Spreadsheet ID>
   ```
3. **Restart** `npm run dev`.

Now every **Register** writes a row to the **Login** sheet, **Login** checks it, and every
**Contact form** writes to the **Enquiries** sheet. Default admin: `admin` / `admin123`
(change it in the Login sheet).

---

## 3. Build for production

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

Deploy the `dist/` folder to any static host (Netlify, Vercel, Hostinger, etc.).
Set the same two `VITE_` variables in the host's environment settings.

---

## Project structure

```
src/
  config.js            business info + sheet names (edit phone/address here)
  data/catalog.js      categories + dummy products (edit products here)
  utils/api.js         Google Sheet fetch/insert + login/signup/enquiry
  store/               auth + cart/wishlist (Zustand, persisted)
  components/          Header, Footer, Layout, ProductCard, ProductImage
  pages/               Home, Shop, Category, Login, Account, Cart, Wishlist, Contact
google-apps-script/Code.gs   the Google Sheet backend (paste into Apps Script)
scripts/gen-database.cjs     regenerates the .xlsx database template
```

### Common issues
- **`Unexpected token '<' … is not valid JSON`** → `.env` not set, or the Apps Script
  deployment access is domain-restricted instead of **Anyone**.
- After editing `Code.gs`, redeploy a **New version** of the Web App.
