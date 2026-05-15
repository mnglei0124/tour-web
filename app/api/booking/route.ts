import { NextResponse } from "next/server";
import { z } from "zod";

// TODO: Implement KakaoTalk AlimTalk API here

const bookingSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(8),
  tour: z.string().min(1),
  date: z.string().min(1),
  people: z.coerce.number().min(1).max(20),
  pickup: z.string().min(2),
  requests: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = bookingSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          errors: result.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // Log the booking data
    console.log("📋 New Booking Request:", result.data);

    // TODO: Save to database
    // TODO: Send confirmation email
    // TODO: Implement KakaoTalk AlimTalk API here

    return NextResponse.json(
      {
        success: true,
        message: "Booking request received successfully!",
        booking: result.data,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid request body",
      },
      { status: 400 }
    );
  }
}
