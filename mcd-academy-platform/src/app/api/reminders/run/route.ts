import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({
    ok: true,
    sent: 0,
    message:
      "Recordatorios simulados. Siguiente paso: integrar provider de email y cron job para envios diarios.",
  });
}
