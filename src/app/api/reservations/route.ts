import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const dateStr = searchParams.get("date");

    if (!dateStr) {
      return NextResponse.json({ error: "Date is required" }, { status: 400 });
    }

    const date = new Date(dateStr);
    const startOfDay = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const endOfDay = new Date(startOfDay.getTime() + 86400000);

    const reservations = await db.reservation.findMany({
      where: {
        date: { gte: startOfDay, lt: endOfDay },
        status: { not: "CANCELLED" },
      },
      select: { time: true },
    });

    const takenSlots = reservations.map((r) => r.time);

    return NextResponse.json({ takenSlots });
  } catch {
    return NextResponse.json(
      { error: "Failed to check availability" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, date, time, partySize, specialNotes } = body;

    if (!name || !email || !phone || !date || !time || !partySize) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const reservationDate = new Date(date);
    const startOfDay = new Date(
      reservationDate.getFullYear(),
      reservationDate.getMonth(),
      reservationDate.getDate()
    );
    const endOfDay = new Date(startOfDay.getTime() + 86400000);

    const existing = await db.reservation.findFirst({
      where: {
        date: { gte: startOfDay, lt: endOfDay },
        time,
        status: { not: "CANCELLED" },
      },
    });

    if (existing) {
      return NextResponse.json(
        {
          error: `This time slot is already booked. Please choose a different time for ${date}.`,
        },
        { status: 409 }
      );
    }

    const reservation = await db.reservation.create({
      data: {
        name,
        email,
        phone,
        date: startOfDay,
        time,
        partySize: parseInt(partySize),
        specialNotes: specialNotes || null,
      },
    });

    return NextResponse.json(reservation, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create reservation" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const { id, status } = await request.json();

    const reservation = await db.reservation.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json(reservation);
  } catch {
    return NextResponse.json(
      { error: "Failed to update reservation" },
      { status: 500 }
    );
  }
}
