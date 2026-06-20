import { NextResponse } from "next/server";

type BookingPayload = {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  date?: string;
  address?: string;
  notes?: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: BookingPayload;
  try {
    body = (await request.json()) as BookingPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { name, email, phone, service, date, address } = body;

  if (!name || !email || !phone || !service || !date || !address) {
    return NextResponse.json(
      { error: "Please fill in all required fields." },
      { status: 400 },
    );
  }

  if (!emailPattern.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  // In a real deployment this is where the booking would be persisted or
  // forwarded to a CRM / email service. For now we acknowledge the request.
  console.log("New home-visit booking request:", {
    name,
    email,
    phone,
    service,
    date,
  });

  return NextResponse.json(
    { ok: true, message: "Booking request received." },
    { status: 201 },
  );
}
