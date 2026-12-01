import { NextRequest, NextResponse } from "next/server";
import { getRooms } from "@/lib/data/rooms";
import type { Room } from "@/lib/types";

// GET /api/rooms?location=Manila&minPrice=3000&maxPrice=9000
export async function GET(request: NextRequest): Promise<NextResponse<Room[] | { error: string }>> {
  const params = request.nextUrl.searchParams;
  const minPrice = params.get("minPrice");
  const maxPrice = params.get("maxPrice");

  if ((minPrice && !/^\d+$/.test(minPrice)) || (maxPrice && !/^\d+$/.test(maxPrice))) {
    return NextResponse.json(
      { error: "minPrice and maxPrice must be whole numbers." },
      { status: 400 },
    );
  }

  try {
    const rooms = await getRooms({
      location: params.get("location") ?? undefined,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
    });
    return NextResponse.json(rooms);
  } catch (error) {
    console.error("GET /api/rooms failed:", error);
    return NextResponse.json({ error: "Could not load rooms." }, { status: 500 });
  }
}
