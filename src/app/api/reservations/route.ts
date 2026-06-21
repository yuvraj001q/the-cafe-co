import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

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
