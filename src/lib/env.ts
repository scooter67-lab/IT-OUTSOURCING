const WEAK_SECRETS = ["dev-secret-key-change-in-production-min-32-chars", "your-secure-random-string-min-32-chars"];

export function validateEnv() {
  if (process.env.NODE_ENV !== "production") return;

  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("AUTH_SECRET must be at least 32 characters in production");
  }

  if (WEAK_SECRETS.some((weak) => secret.includes(weak))) {
    throw new Error("AUTH_SECRET must not use a default dev value in production");
  }

  // ADMIN_PASSWORD нужен только для seed; на проде его лучше не держать в .env
  if (process.env.ADMIN_PASSWORD === "admin123") {
    throw new Error("ADMIN_PASSWORD must not use the default value in production");
  }
}
