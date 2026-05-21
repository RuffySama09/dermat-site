import { NextResponse } from "next/server";

type AppointmentPayload = {
  name?: string;
  phone?: string;
  reason?: string;
  time?: string;
  message?: string;
};

export async function POST(request: Request) {
  let payload: AppointmentPayload;

  try {
    payload = (await request.json()) as AppointmentPayload;
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Invalid appointment request."
      },
      { status: 400 }
    );
  }

  if (!payload.name || !payload.phone) {
    return NextResponse.json(
      {
        ok: false,
        message: "Name and phone are required."
      },
      { status: 400 }
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Appointment request received.",
    submittedAt: new Date().toISOString(),
    request: {
      name: payload.name,
      phone: payload.phone,
      reason: payload.reason || "General dermatology consultation",
      time: payload.time || "Preferred time not selected",
      message: payload.message || ""
    }
  });
}
