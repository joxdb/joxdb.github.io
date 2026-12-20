# JoxDB website

The site describes an in-memory NoSQL database that is still in development.
Edit the overview in `src/pages/Index.tsx` and its components. The edited first-person story lives in `src/pages/History.tsx`. The original notes are not part of the static output.

## Local development

Use Node.js 24 and the checked-in pnpm lockfile.

```sh
pnpm ci

pnpm run dev
```

Open the local Vite URL and visit `/history/` for the story. To check the static version, run the following commands.

```sh
pnpm test

pnpm run build

pnpm run preview
```

Use `pnpm run build` for production. The build script uses Vite to compile the React renderer and the browser assets. It generates `dist/index.html`, `dist/history/index.html` and `dist/404.html` with page-specific metadata. Only `dist/` goes to the host. The theme switch and active navigation use a small browser script. Reading, chapter links, the mobile menu and the FAQ work without JavaScript.

## Publishing when ready

Before publishing, review the edited story with the author and check the repository and documentation links. Update the development status and availability only when confirmed.

### GitHub Pages

1. Set the Pages publishing source to **GitHub Actions** in the repository settings.
2. When ready to publish, manually run **Deploy JoxDB to GitHub Pages** in the Actions tab. Pushes do not trigger this workflow.
3. The workflow uses the Pages base path for both root sites and project sites. To test a project path locally, set `SITE_BASE=/repository-name/` for both the build and preview commands.

### Vercel

Import the repository when ready to deploy. `vercel.json` specifies the install command, build command, static output directory and trailing slashes. Leave `SITE_BASE` unset for root hosting. Vercel Git integration can publish on pushes once connected. There is no single-page fallback rewrite.

## Author and license

Developed by Saksham Joshi and the JoxDB contributors. MIT License.

Golos Text is served locally under the SIL Open Font License in `public/fonts/OFL.txt`.
