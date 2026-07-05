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
  console.warn('⚠️  JWT_SECRET is not set — using an insecure dev-only default. Set it before deploying.');
}

export const env = {
  port: Number(requireEnv('PORT', '4000')),
  mongoUri: requireEnv('MONGO_URI', 'mongodb://127.0.0.1:27017/cubic'),
  clientUrl: requireEnv('CLIENT_URL', 'http://localhost:5173'),
  jwtSecret,
  isProduction: process.env.NODE_ENV === 'production',
};
