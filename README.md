# 🏗️ Malgudi Cranes & Components — Website

A professional, full-stack Node.js website for **Malgudi Cranes & Components**, crane manufacturer based in Bhosari MIDC, Pune.

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Runtime | Node.js |
| Framework | Express.js |
| Template Engine | Handlebars (HBS) |
| Styling | Custom CSS (CSS Variables, Grid, Flexbox) |
| Security | Helmet, Rate Limiting, Input Validation |
| Performance | Compression, Static file caching |

---

## 📁 Project Structure

```
malgudi-cranes/
├── server.js               # Main entry point
├── package.json
├── .env.example            # Environment variables template
├── routes/
│   ├── index.js            # Page routes (GET)
│   └── api.js              # API routes (POST for forms)
├── data/
│   └── products.js         # Product data & company info
├── views/
│   ├── layouts/
│   │   └── main.hbs        # Main HTML layout
│   ├── partials/
│   │   ├── navbar.hbs      # Site header + navigation
│   │   └── footer.hbs      # Site footer
│   ├── home.hbs            # Homepage
│   ├── products.hbs        # Product listing page
│   ├── product-detail.hbs  # Individual product page
│   ├── about.hbs           # About us page
│   ├── contact.hbs         # Contact page
│   ├── quote.hbs           # Quote request page
│   └── 404.hbs             # 404 error page
└── public/
    ├── css/
    │   └── main.css        # All styles
    └── js/
        └── main.js         # Client-side interactivity
```

---

## ⚡ Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Set up environment variables
```bash
cp .env.example .env
# Edit .env with your configuration
```

### 3. Start in development mode
```bash
npm run dev
```

### 4. Start in production
```bash
npm start
```

The server runs at **http://localhost:3000**

---

## 🌐 Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage with hero, products, testimonials |
| `/products` | Full product catalogue (filterable by category) |
| `/products/:slug` | Individual product detail page |
| `/about` | Company history, leadership, certifications |
| `/contact` | Contact form + company info |
| `/get-quote` | Detailed quote request form |

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/contact` | Submit contact form |
| POST | `/api/quote` | Submit quote request |
| GET | `/api/inquiries` | View all contact inquiries |
| GET | `/api/quotes` | View all quote requests |
| GET | `/api/health` | Server health check |

---

## 🔒 Security Features

- **Helmet.js** — HTTP security headers
- **Rate Limiting** — 5 form submissions per 15 minutes per IP
- **Input Validation** — Server-side validation with express-validator
- **CORS** — Cross-origin resource sharing configured
- **Compression** — Gzip compression for all responses

---

## 📦 Production Deployment

### Environment Variables (required in production)
```
PORT=3000
NODE_ENV=production
SMTP_HOST=your-smtp-host
SMTP_PORT=587
SMTP_USER=your-email
SMTP_PASS=your-password
CONTACT_TO=info@malgudicranes.com
```

### PM2 (recommended)
```bash
npm install -g pm2
pm2 start server.js --name malgudi-cranes
pm2 save
pm2 startup
```

### With Nginx reverse proxy
```nginx
server {
    listen 80;
    server_name malgudicranes.com www.malgudicranes.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## 🎨 Customisation

- **Colors** — Edit CSS variables in `public/css/main.css` (`:root` section)
- **Products** — Add/edit products in `data/products.js`
- **Company Info** — Update footer, contact, and data files
- **Database** — Replace in-memory arrays in `routes/api.js` with MongoDB/MySQL

---

## 📞 Company Details

**Malgudi Cranes & Components**  
Plot No. 149/2, PCNTDA, Bhosari MIDC  
Pune – 411026, Maharashtra, India  
Est. 2003 | ISO 9001:2015 Certified
