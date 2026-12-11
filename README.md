# Shivaganesh A — Developer Portfolio

Interactive personal portfolio website built with React, Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Getting Started

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Contact Form Configuration

The contact form supports two real delivery backends (and never fakes submission):

1. **EmailJS (Client-side — Recommended for static/Vercel hosting)**
   Copy `.env.example` to `.env` and populate:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`

2. **Serverless / Local API (`/api/contact` via Resend)**
   Set `RESEND_API_KEY` in your `.env` or Vercel environment variables.
