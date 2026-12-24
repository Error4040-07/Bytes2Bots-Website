import { cookies } from "next/headers";
import { jsonNoStore, verifySameOrigin } from "@/lib/auth/security";
import { clearSessionCookie, SESSION_COOKIE_NAME } from "@/lib/auth/session";
import { getAdminAuth } from "@/lib/firebase/admin";

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return jsonNoStore({ error: "Forbidden origin." }, { status: 403 });
  }

  const cookieStore = await cookies();
  const raw = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (raw) {
    try {
      const decoded = await getAdminAuth().verifySessionCookie(raw, false);
      await getAdminAuth().revokeRefreshTokens(decoded.uid);
    } catch {
      // Expired or invalid cookie — still clear it on response.
    }
  }

  const response = jsonNoStore({ ok: true });
  clearSessionCookie(response);
  return response;
}
