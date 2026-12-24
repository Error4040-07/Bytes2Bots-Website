import "server-only";

const MIN_SESSION_MS = 5 * 60 * 1000;
const MAX_SESSION_MS = 14 * 24 * 60 * 60 * 1000;
const DEFAULT_SESSION_MS = 24 * 60 * 60 * 1000;

export function parseCsvEnv(name: string): string[] {
  const raw = process.env[name];
  if (!raw) return [];
  return raw
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
}

export function getSessionMaxAgeMs(): number {
  const raw = process.env.SESSION_MAX_AGE_MS;
  if (!raw) return DEFAULT_SESSION_MS;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed)) return DEFAULT_SESSION_MS;
  return Math.min(Math.max(Math.floor(parsed), MIN_SESSION_MS), MAX_SESSION_MS);
}

export function getAllowedAdminProviders(): string[] {
  // Fails closed until explicitly configured in environment variables.
  return parseCsvEnv("ADMIN_OAUTH_PROVIDERS");
}

export function getSuperAdminEmails(): string[] {
  return parseCsvEnv("SUPER_ADMIN_EMAILS");
}

export function getSuperAdminDefaultIds(): string[] {
  const configured = parseCsvEnv("SUPER_ADMIN_DEFAULT_IDS");
  return configured.length > 0 ? configured : ["24dec033", "24uec203"];
}

export function getAdminEmailDomain(): string | null {
  const raw = process.env.ADMIN_EMAIL_DOMAIN?.trim().toLowerCase();
  if (!raw) return null;
  return raw.replace(/^@+/, "") || null;
}

export function getFirebaseWebApiKey(): string {
  const key = process.env.FIREBASE_WEB_API_KEY?.trim();
  if (!key) {
    throw new Error("Missing FIREBASE_WEB_API_KEY environment variable.");
  }
  return key;
}
