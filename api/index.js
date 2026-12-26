// api/index.js — server entrypoint.
//
// Everything the app adds goes between createSliceServer() and start(). The
// framework owns the mechanics (security, static, bundles, SPA fallback, SEO
// head, 404); this app only provides the generated artifacts: seo.json and the
// social cards the image generator writes under public/og/.
//
// `--production` is what `slice start` passes; the framework also honours
// NODE_ENV, so either works when running the file by hand.

import { createSliceServer } from 'slicejs-web-framework/api/framework/server.js';

const production = process.env.NODE_ENV === 'production' || process.argv.includes('--production');
const mode = production ? 'production' : 'development';

const { app, start } = createSliceServer({
  mode,
  seo: {
    // Relative paths resolve inside the deployed public/ folder, so the same
    // config works for src/ in development and dist/ in production.
    manifest: 'seo.json',
    images: 'og/manifest.json'
  }
});

// Security headers (COOP, Permissions-Policy, and strict production CSP).
// camera=(self) and microphone=(self) remain allowed for MediaCaptureService demos.
const PRODUCTION_CSP = [
  "default-src 'self'",
  "script-src 'self' https://static.cloudflareinsights.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https:",
  "connect-src 'self' https://cloudflareinsights.com https://static.cloudflareinsights.com https://api.github.com https://registry.npmjs.org",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'"
].join('; ');

app.use((req, res, next) => {
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  res.setHeader('Permissions-Policy', 'camera=(self), microphone=(self), geolocation=(), payment=(), usb=()');
  if (production) {
    res.setHeader('Content-Security-Policy', PRODUCTION_CSP);
  }
  if (req.path.startsWith('/images/')) {
    res.setHeader('Cache-Control', 'public, max-age=86400, stale-while-revalidate=604800');
  }
  next();
});

await start();

export default app;
