# Parag Sharma Portfolio

React portfolio converted from the original HTML site.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Contact form

The form posts to `/api/contact`. During development, Vite forwards messages to FormSubmit so they land in `sharma.parag6162@gmail.com`.

On the first submission, FormSubmit sends an activation email to `sharma.parag6162@gmail.com`. Open that email, click **Activate Form**, then submit again. After that, messages arrive in the inbox.

## WAMP / Apache

```bash
npm run build
```

Point Apache at the `dist` folder. `contact.php` handles `/api/contact` through `.htaccess`.

## Contact actions

Sticky WhatsApp, Call, and Email buttons use:

- WhatsApp: `+91 84392 84816`
- Call: `+91 84392 84816`
- Email: `sharma.parag6162@gmail.com`
