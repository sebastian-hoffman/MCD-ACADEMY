import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = (await request.json()) as { planId?: string };

  if (!body.planId) {
    return NextResponse.json({ ok: false, message: "Plan no informado." }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    message:
      "Checkout de demostracion creado. Para produccion conectar Stripe Checkout Session en este endpoint.",
  });
}
