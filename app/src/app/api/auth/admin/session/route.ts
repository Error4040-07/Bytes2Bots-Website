import { getAllowedAdminProviders, getSessionMaxAgeMs } from "@/lib/env";
import { resolveAdminRole } from "@/lib/auth/roles";
import {
  isJsonRequest,
  jsonNoStore,
  verifySameOrigin,
} from "@/lib/auth/security";
import { setSessionCookie } from "@/lib/auth/session";
import { getAdminAuth } from "@/lib/firebase/admin";

const MAX_RECENT_SIGN_IN_SEC = 5 * 60;

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return jsonNoStore({ error: "Forbidden origin." }, { status: 403 });
  }

  if (!isJsonRequest(request)) {
    return jsonNoStore(
      { error: "Content-Type must be application/json." },
      { status: 415 },
    );
  }

  const allowedProviders = getAllowedAdminProviders();
  if (allowedProviders.length === 0) {
    return jsonNoStore(
      { error: "Admin OAuth providers are not configured." },
      { status: 500 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonNoStore({ error: "Invalid JSON body." }, { status: 400 });
  }

  const idToken =
    body && typeof body === "object" && "idToken" in body
      ? (body as { idToken?: unknown }).idToken
      : undefined;

  if (typeof idToken !== "string" || idToken.trim().length === 0) {
    return jsonNoStore({ error: "Missing OAuth ID token." }, { status: 400 });
  }

  try {
    const adminAuth = getAdminAuth();
    const decoded = await adminAuth.verifyIdToken(idToken, true);
    const provider = decoded.firebase?.sign_in_provider ?? "";

    if (!allowedProviders.includes(provider)) {
      return jsonNoStore(
        { error: "OAuth provider is not permitted for admin login." },
        { status: 403 },
      );
    }

    if (!decoded.email || decoded.email_verified !== true) {
      return jsonNoStore(
        { error: "Verified email is required for admin login." },
        { status: 403 },
      );
    }

    const nowSec = Math.floor(Date.now() / 1000);
    if (
      typeof decoded.auth_time !== "number" ||
      nowSec - decoded.auth_time > MAX_RECENT_SIGN_IN_SEC
    ) {
      return jsonNoStore(
        { error: "Sign-in is too old. Please authenticate again." },
        { status: 401 },
      );
    }

    const email = decoded.email.toLowerCase();
    const role = await resolveAdminRole(email);
    if (!role) {
      return jsonNoStore(
        { error: "Account is not authorized as an admin." },
        { status: 403 },
      );
    }

    const sessionCookie = await adminAuth.createSessionCookie(idToken, {
      expiresIn: getSessionMaxAgeMs(),
    });

    const response = jsonNoStore({
      user: {
        uid: decoded.uid,
        email,
        role,
        authType: "admin",
        displayName: typeof decoded.name === "string" ? decoded.name : null,
      },
    });
    setSessionCookie(response, sessionCookie);
    return response;
  } catch (err) {
    console.error("[auth/admin/session] Error:", err);
    return jsonNoStore(
      { error: "Invalid or expired OAuth token." },
      { status: 401 },
    );
  }
}
