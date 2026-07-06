import 'dotenv/config';

function requireEnv(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (value === undefined) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

const DEV_JWT_SECRET = 'dev-only-insecure-secret-do-not-use-in-production';
const jwtSecret = requireEnv('JWT_SECRET', DEV_JWT_SECRET);
if (jwtSecret === DEV_JWT_SECRET) {
  if (process.env.NODE_ENV === 'production') {
    // A guessable signing key means anyone can forge auth tokens — refuse to boot.
    throw new Error('JWT_SECRET must be set in production (generate one: openssl rand -base64 48)');
  }
  console.warn('⚠️  JWT_SECRET is not set — using an insecure dev-only default. Set it before deploying.');
}

export const env = {
  port: Number(requireEnv('PORT', '4000')),
  mongoUri: requireEnv('MONGO_URI', 'mongodb://127.0.0.1:27017/cubic'),
  clientUrl: requireEnv('CLIENT_URL', 'http://localhost:5173'),
  jwtSecret,
  isProduction: process.env.NODE_ENV === 'production',
  // Path to the built client (client/dist). When present, the server also
  // serves the SPA from the same origin — required for the SameSite=Lax auth
  // cookie to work on single-service hosts like Render. Left unset in the
  // docker/nginx setup, where nginx serves the static files instead.
  clientDist: process.env.CLIENT_DIST,
  // Unlisted by default: robots.txt disallows crawling until SITE_PUBLIC=true.
  // Pairs with the noindex meta tag in client/index.html.
  sitePublic: process.env.SITE_PUBLIC === 'true',
};
