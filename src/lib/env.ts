import { z } from "zod";

const serverEnvSchema = z.object({
  EXTERNAL_API_BASE_URL: z.url(),
  EXTERNAL_API_KEY: z.string().min(1),
});

/**
 * Validated at first import so a missing/malformed env var fails fast at
 * server startup instead of surfacing as a cryptic fetch error later.
 * Only import this from server-only code (route handlers, server actions,
 * server components, src/server/**) — never from a "use client" file.
 */
export const serverEnv = serverEnvSchema.parse({
  EXTERNAL_API_BASE_URL: process.env.EXTERNAL_API_BASE_URL,
  EXTERNAL_API_KEY: process.env.EXTERNAL_API_KEY,
});
