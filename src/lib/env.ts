export function requireEnv(name: string): string {
  const v = process.env[name];
  if (!v) {
    throw new Error(
      `Missing environment variable: ${name}. Add it to .env.local (local dev) or Vercel project settings (production).`,
    );
  }
  return v;
}

