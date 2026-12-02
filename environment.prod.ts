export const environment = {
  production: true,
  // The Vercel rewrite in vercel.json proxies /api to the Render backend,
  // so the deployed app always talks to its own /api path (no CORS issues).
  apiUrl: '/api',
};
