# Freelance Tech website

A responsive React + Vite website for Freelance Tech, using the supplied logo and its purple / magenta / orange palette.

## Run locally

1. Install Node.js (LTS).
2. Extract this folder.
3. Open a terminal inside the project folder.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Before publishing

- Replace `https://www.yourdomain.com/` in `index.html` with your real domain.
- Confirm the business address and contact details before adding them.
- Connect the enquiry form in `src/App.jsx` to your email service or backend. It currently validates the fields and displays a setup notice; it does not send messages.
- Add real project images, portfolio items, testimonials and verified business details when available.
- Create and verify a Google Business Profile. Do not add a street address unless customers can visit that location.
- Submit `/sitemap.xml` to Google Search Console after deployment. Add a sitemap and `robots.txt` before launch.

## Build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.
