# DZGear — dzgear.com site for DTGrip (DTG RIP software)

Next.js 15 marketing site for DTGrip, DTG RIP software for Windows and macOS. Cloned from the
client-shop template and stripped to a clean marketing shell.

## Pages
- `/` landing
- `/pricing` — $150 one-time license, free email support
- `/reviews` — real order reviews (5 orders, 5-star average)
- `/remote-setup` — hands-on remote setup and printer troubleshooting, $50/hour, minimum 1 hour
- `/pricing` — $150 one-time license, free email support
- `/reviews` — real order reviews (5 orders, 5-star average)
- `/remote-setup` — hands-on remote setup and printer troubleshooting, $50/hour, minimum 1 hour
- `/software-simulator` — interactive UI demo mirroring the real app panels
- `/faq` — with FAQPage JSON-LD
- `/blog` + `/blog/<slug>` — known software and hardware issues from real shop troubleshooting
- `/privacy`, `/terms`
- `/contact` — form posts to `/api/contact` (nodemailer; falls back to logging if no SMTP configured)

## SEO
Per-page metadata, OpenGraph, JSON-LD (SoftwareApplication + FAQPage), `app/sitemap.ts`,
`app/robots.ts`. Canonical host: dzgear.com.

## Run / build

```bash
npm install
npm run build          # or npm run build:cloudflare for Cloudflare Workers
```

Environment for the contact form:

```
CONTACT_EMAIL=designzonegear@gmail.com
SMTP_HOST=  SMTP_PORT=587  SMTP_USER=  SMTP_PASS=  SMTP_FROM=
```

Without `CONTACT_EMAIL` the form still accepts submissions and logs them, so nothing is lost while
mail is being wired up.

Blog posts live in `content/blog/*.md` with frontmatter (`title`, `date`, `tags`, `excerpt`).
