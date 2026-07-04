import 'dotenv/config';

function requireEnv(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (value === undefined) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const env = {
  port: Number(requireEnv('PORT', '4000')),
  mongoUri: requireEnv('MONGO_URI', 'mongodb://127.0.0.1:27017/cubic'),
  clientUrl: requireEnv('CLIENT_URL', 'http://localhost:5173'),
};
