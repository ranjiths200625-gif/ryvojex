# RYVOJEX Deployment Guide

This guide covers deploying the **RYVOJEX** MERN stack application to production.

---

## 1. Database (MongoDB Atlas)
1. Create a free or dedicated cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user with read/write access and whitelist your backend host IP (or configure VPC peering).
3. Copy the connection string into `MONGODB_URI`.
4. Run the seed script once against production to initialize the Admin account, Settings, and Services:
   ```bash
   MONGODB_URI="your_atlas_uri" ADMIN_PASSWORD="StrongProductionPassword" npm --prefix backend run seed
   ```

---

## 2. Image Storage (Cloudinary)
1. Create an account at [Cloudinary](https://cloudinary.com/).
2. Copy `Cloud Name`, `API Key`, and `API Secret` into backend environment variables:
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`

---

## 3. Email Notifications (SMTP / Nodemailer)
1. Configure an SMTP provider (Gmail App Password, Brevo, Resend SMTP, or Zoho Mail).
2. Set in backend environment:
   - `SMTP_HOST`
   - `SMTP_PORT` (typically `587` with `SMTP_SECURE=false`, or `465` with `SMTP_SECURE=true`)
   - `SMTP_USER`
   - `SMTP_PASS`
   - `SMTP_FROM`
   - `ENQUIRY_NOTIFY_EMAIL`

---

## 4. Backend Deployment (Render / Railway / VPS)
1. Root directory: `backend`
2. Build command: `npm install`
3. Start command: `npm start`
4. Set all environment variables from `backend/.env.example`:
   - `NODE_ENV=production`
   - `PORT=5000` (or platform-injected port)
   - `CLIENT_URL=https://your-frontend-domain.com`
   - `JWT_SECRET=<64+ char random secret>`
   - `MONGODB_URI`, `CLOUDINARY_*`, `SMTP_*`
5. Verify health endpoint: `GET https://your-api-domain.com/api/health`

---

## 5. Frontend Deployment (Vercel / Netlify)
1. Root directory: `frontend`
2. Build command: `npm run build`
3. Output directory: `dist`
4. Environment variables (`frontend/.env`):
   - `VITE_API_URL=https://your-api-domain.com/api`
   - `VITE_WHATSAPP_NUMBER=91YOURNUMBER`
   - `VITE_BUSINESS_EMAIL=hello@ryvojex.com`
5. Configure SPA fallback rewrite so client routes (`/portfolio`, `/admin/dashboard`, etc.) serve `index.html`:
   - **Vercel (`frontend/vercel.json`)** or **Netlify (`_redirects`)**: `/* /index.html 200`

---

## 6. Post-Deployment Checklist
- [ ] Log in at `/admin/login` with your seeded admin credentials.
- [ ] Update WhatsApp number, email, and social links in `/admin/settings`.
- [ ] Replace or unpublish `Sample Work` items as real client projects are uploaded.
- [ ] Submit a test enquiry on `/contact` and confirm it appears in `/admin/enquiries` and triggers SMTP email notification.
- [ ] Update `frontend/public/sitemap.xml` and `robots.txt` with your production domain.
