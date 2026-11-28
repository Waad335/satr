import "server-only";
import { z } from "zod";

/**
 * Server-only configuration. Importing this module from a Client Component fails the build.
 * M1 has no secrets yet; keys are added here, each with validation, in the milestone that needs them.
 */
const booleanFlag = z
  .enum(["true", "false"])
  .default("false")
  .transform((value) => value === "true");

const serverEnvSchema = z.object({
  SATR_AI_ENABLED: booleanFlag,
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

export function parseServerEnv(raw: Record<string, string | undefined>): ServerEnv {
  const result = serverEnvSchema.safeParse(raw);
  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join("; ");
    throw new Error(`Invalid server environment configuration: ${details}`);
  }
  return result.data;
}

let cached: ServerEnv | undefined;

export function getServerEnv(): ServerEnv {
  cached ??= parseServerEnv({
    SATR_AI_ENABLED: process.env.SATR_AI_ENABLED,
  });
  return cached;
}
