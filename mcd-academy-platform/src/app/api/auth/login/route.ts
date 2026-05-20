import { NextResponse } from "next/server";
import { encodeSession, SESSION_COOKIE_NAME } from "@/lib/session";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    email?: string;
    name?: string;
    next?: string;
  };

  const email = (body.email || "").trim().toLowerCase();
  const name = (body.name || "").trim() || "Usuario MCD";

  if (!email || !email.includes("@")) {
    return NextResponse.json({ ok: false, message: "Email invalido." }, { status: 400 });
  }

  const role = email.endsWith("@mcdadmin.com") ? "admin" : "user";
  const subscribed = role === "admin" || !email.includes("trial");

  const session = encodeSession({
    email,
    name,
    role,
    subscribed,
  });

  const response = NextResponse.json({ ok: true, redirectTo: body.next || "/dashboard" });
  response.cookies.set(SESSION_COOKIE_NAME, session, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 30,
  });

  return response;
}
