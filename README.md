# RYVOJEX — Creative Digital Studio (Full-Stack MERN Application)

**Tagline:** *Your Vision, Our Creation.*  
**Headline:** *We Turn Ideas Into Digital Experiences.*

RYVOJEX is a full-stack MERN web application for a creative digital studio specializing in **Website Development**, **Poster Design**, **Logo Design**, **Photo Editing**, and **Video Editing** for clients in India and worldwide.

---

## Tech Stack

### Frontend
- **React 18** + **Vite**
- **Tailwind CSS** (custom dark futuristic theme: `#08080D`, `#11111A`, `#6C3BFF`, `#9B72FF`, `#C5C5D0`, `#9292A3`)
- **React Router DOM**
- **Axios**
- **Lucide React**
- **Framer Motion**
- **React Hook Form**

### Backend
- **Node.js** & **Express.js** (REST API)
- **MongoDB** & **Mongoose**
- **JWT Authentication** + **bcryptjs**
- **Multer** + **Cloudinary** (image upload & asset cleanup)
- **Nodemailer** (SMTP email notifications)
- **Helmet**, **CORS**, **Express Rate Limit**, **Express Validator**

---

## Project Structure

```text
ryvojex/
├── backend/
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── app.js
│       ├── server.js
│       ├── config/          # db.js, cloudinary.js, mailer.js, businessConfig.js
│       ├── controllers/     # auth, portfolio, service, enquiry, testimonial, caseStudy, settings, upload, clientPortal
│       ├── middleware/      # auth (JWT + RBAC), upload (Multer), validate, errorHandler
│       ├── models/          # Admin, Portfolio, Service, Enquiry, Testimonial, CaseStudy, Settings, ClientProject
│       ├── routes/          # Express REST API routes
│       ├── seeds/           # seed.js (initial admin, services, settings, sample data)
│       └── utils/           # slugify.js
├── frontend/
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── public/              # favicon.svg, robots.txt, sitemap.xml, samples/
│   └── src/
│       ├── App.jsx
│       ├── config/          # businessConfig.js
│       ├── context/         # AuthContext.jsx, SettingsContext.jsx
│       ├── components/      # common/, layout/, sections/ (including QuotationGenerator)
│       ├── pages/
│       │   ├── public/      # Home, About, Services, Portfolio, CaseStudies, CaseStudyDetail, Pricing, Quote, Contact, ClientPortal
│       │   └── admin/       # Login, Dashboard, Portfolio, Services, Enquiries, Testimonials, CaseStudies, Settings
│       └── utils/           # api.js, whatsapp.js, seo.jsx
├── DEPLOYMENT.md
├── package.json
└── README.md
```

---

## Local Setup & Running Instructions

### 1. Prerequisites
- **Node.js** (v18+ or v24+)
- **MongoDB** (local `mongod` or MongoDB Atlas connection URI)

### 2. Install Dependencies
```bash
npm run install:all
```

### 3. Configure Environment Variables
Copy the example files and update values:
```bash
# Backend
cp backend/.env.example backend/.env

# Frontend
cp frontend/.env.example frontend/.env
```

Key backend variables (`backend/.env`):
- `MONGODB_URI` — MongoDB connection string (e.g. `mongodb://127.0.0.1:27017/ryvojex`)
- `JWT_SECRET` — Strong secret string for signing JWT tokens
- `ADMIN_USERNAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` — Initial admin credentials for seeding
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` — Cloudinary upload credentials
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` — Nodemailer SMTP credentials
- `CLIENT_URL` — Allowed CORS origin (e.g. `http://localhost:5173`)

### 4. Seed the Database
Make sure MongoDB is running, then run the seed script once to create the initial admin user, default business settings, 5 core services, and sample demonstration content:
```bash
npm run seed
```

### 5. Run Backend & Frontend
Start the Express backend (port `5000`):
```bash
npm run dev:backend
```

In a second terminal, start the Vite React frontend (port `5173`):
```bash
npm run dev:frontend
```

Open:
- Public Website: `http://localhost:5173`
- Admin Dashboard Login: `http://localhost:5173/admin/login`

---

## Security Notes
- Public admin registration is intentionally disabled. Admin accounts are provisioned via `backend/src/seeds/seed.js`.
- Change the default seeded `ADMIN_PASSWORD` and `JWT_SECRET` before deploying to production.
- Public GET endpoints return only `published: true` items unless authenticated as an authorized admin requesting drafts.
- No online payment gateways (Razorpay, Stripe, PayPal) are integrated.
