import "server-only";
import {
  getAdminEmailDomain,
  getSuperAdminDefaultIds,
  getSuperAdminEmails,
} from "@/lib/env";
import { getAdminDb } from "@/lib/firebase/admin";
import { isSafeDocId } from "./security";
import { isAdminRole, type AdminRole } from "./types";

export async function resolveAdminRole(
  email: string,
): Promise<AdminRole | null> {
  const normalized = email.trim().toLowerCase();
  if (!normalized || !isSafeDocId(normalized)) return null;

  if (getSuperAdminEmails().includes(normalized)) {
    return "super_admin";
  }

  const domain = getAdminEmailDomain();
  if (domain) {
    const defaultSuperAdmins = getSuperAdminDefaultIds().map(
      (id) => `${id}@${domain}`,
    );
    if (defaultSuperAdmins.includes(normalized)) {
      return "super_admin";
    }
  }

  const snapshot = await getAdminDb()
    .collection("admins")
    .doc(normalized)
    .get();
  if (!snapshot.exists) return null;

  const data = snapshot.data();
  if (!data || data.active === false) return null;

  return isAdminRole(data.role) ? data.role : null;
}
