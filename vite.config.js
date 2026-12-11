import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Optional local dev middleware for /api/contact when testing without Vercel CLI.
// Never fakes delivery: only succeeds if RESEND_API_KEY is configured in environment.
function localContactApiPlugin() {
  return {
    name: 'local-contact-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Method not allowed' }));
          return;
        }

        let rawBody = '';
        req.on('data', (chunk) => {
          rawBody += chunk;
        });

        req.on('end', async () => {
          try {
            const data = JSON.parse(rawBody || '{}');
            const name = String(data.name || '').trim();
            const email = String(data.email || '').trim();
            const subject = String(data.subject || '').trim();
            const message = String(data.message || '').trim();

            if (!name || !email || !subject || !message) {
              res.statusCode = 400;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: 'All contact fields are required.' }));
              return;
            }

            const resendKey = process.env.RESEND_API_KEY;
            if (!resendKey) {
              res.statusCode = 503;
              res.setHeader('Content-Type', 'application/json');
              res.end(
                JSON.stringify({
                  error:
                    'Email delivery service is not configured yet. Add EmailJS credentials (VITE_EMAILJS_*) or RESEND_API_KEY in .env, or use the direct email link below.',
                })
              );
              return;
            }

            const upstream = await fetch('https://api.resend.com/emails', {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${resendKey}`,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                from: process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>',
                to: ['a.shivaganesh1203@gmail.com'],
                reply_to: email,
                subject: `[Portfolio Contact] ${subject}`,
                text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
              }),
            });

            if (!upstream.ok) {
              const errText = await upstream.text();
              res.statusCode = 502;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: `Mail provider error: ${errText}` }));
              return;
            }

            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ ok: true }));
          } catch (err) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: err.message || 'Server error' }));
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localContactApiPlugin()],
});
