import { defineConfig } from 'drizzle-kit';

try {
  process.loadEnvFile();
} catch {
  // Ignore missing .env in production (Render injects env vars directly)
}

export default defineConfig({
  schema: './src/db/schema.ts', // keep your existing schema path
  out: './drizzle',             // keep your existing out path
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
