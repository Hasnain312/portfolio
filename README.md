# Hasnain Qadir — Developer Portfolio

Responsive React portfolio built with Vite, Tailwind CSS, Framer Motion, and Lucide icons.

## Run locally

```sh
npm install
npm run dev
```

Create an optimized static build with `npm run build`; preview it with `npm run preview`.
Deploy the generated `dist/` directory to any static web host.

## Deploy to GitHub Pages

Push this project to GitHub on the `main` branch. In the repository, open
**Settings → Pages** and set the build and deployment source to **GitHub Actions**.
The workflow in `.github/workflows/deploy.yml` builds and deploys the site on every
push to `main` (or when started manually from the Actions tab).

The site URL is `https://<owner>.github.io/<repository>/`. For a user or organization
site repository named `<owner>.github.io`, the workflow automatically publishes at
`https://<owner>.github.io/`.

The CV download is the supplied resume in `public/Hasnain-Qadir-CV.pdf`. The contact
form validates its fields in the browser and opens a pre-filled message in the visitor's
email app; it does not transmit or store form submissions.
