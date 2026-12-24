import { jsonNoStore } from "@/lib/auth/security";
import { getSession } from "@/lib/auth/session";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return jsonNoStore({ error: "Unauthorized." }, { status: 401 });
  }
  return jsonNoStore({ user: session });
}
