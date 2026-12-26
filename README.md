# Parag Sharma Portfolio

React portfolio converted from the original HTML site.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Production build

```bash
set SITE_URL=https://your-domain.com
npm run build
```

On PowerShell:

```powershell
$env:SITE_URL="https://your-domain.com"
npm run build
```

`SITE_URL` is used for absolute canonical, Open Graph, sitemap, and robots URLs. Deploy the `dist` folder at the domain root when possible.

For a subdirectory such as WAMP `http://localhost/parag-portfolio/dist/`:

```powershell
$env:SITE_URL="http://localhost"
$env:BASE_PATH="/parag-portfolio/dist/"
npm run build
```

## Contact form

The form posts to `/api/contact`. During development, Vite forwards messages to FormSubmit so they land in `sharma.parag6162@gmail.com`.

On the first submission from a new site address, FormSubmit sends an activation email to `sharma.parag6162@gmail.com`. Open that email, click **Activate Form**, then submit again. After that, messages arrive in the inbox.

## Cloudflare Workers

The live site needs the Worker in `worker/index.js`. Static hosting alone serves the homepage for `/api/contact`, which is why the form cannot start a session.

Build for the Workers domain, then deploy:

```powershell
$env:SITE_URL="https://parag.sharma10.workers.dev"
$env:BASE_PATH="/"
npm run build
npx wrangler deploy
```

Set a contact secret once:

```powershell
npx wrangler secret put CONTACT_SECRET
```

If the Worker is not deployed yet, the form falls back to FormSubmit from the browser after the new frontend is published.

## WAMP / Apache

```bash
npm run build
```

This WAMP copy is currently built for `http://localhost/parag-portfolio/dist/`. `contact.php` handles `/api/contact` through `.htaccess`. Unknown URLs return the custom 404 page with a 404 status.

For a domain-root deploy, rebuild without `BASE_PATH` and point Apache at `dist`.

## Contact actions

Sticky WhatsApp, Call, and Email buttons stay on the site. The email address and phone number are not printed on the pages.
