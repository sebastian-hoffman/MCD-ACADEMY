import { cookies } from "next/headers";
import { UserSession } from "@/lib/types";

const COOKIE_NAME = "mcd_session";

export async function getSession(): Promise<UserSession | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(COOKIE_NAME)?.value;

  if (!raw) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(raw, "base64").toString("utf-8")) as UserSession;
    if (!parsed.email || !parsed.role) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function encodeSession(session: UserSession) {
  return Buffer.from(JSON.stringify(session), "utf-8").toString("base64");
}

export const SESSION_COOKIE_NAME = COOKIE_NAME;
