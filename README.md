# FakultyNG Website

Next.js website for FakultyNG, prepared for Railway deployment.

## Local development

```bash
npm install
npm run dev
```

## Production

```bash
npm run build
npm run start
```

Railway uses `railway.json` to run the same build and start commands. Next.js automatically reads Railway's `PORT` environment variable.

## Railway deployment

1. Push this folder to a GitHub repository.
2. In Railway, create a new project and choose **Deploy from GitHub repo**.
3. Select the repository and deploy. No environment variables are required for the current version.
4. Generate a Railway domain from the service's **Settings** tab.

The `out` folder is ignored because Railway runs the Next.js server directly. For cPanel static hosting, restore `output: "export"` in `next.config.mjs`, run `npm run build`, and upload the generated `out` contents.
