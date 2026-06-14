import { NextResponse } from "next/server";
import { resend } from "@/lib/resend";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const date = searchParams.get("date");

    if (!date) {
      return NextResponse.json({ error: "Missing date" }, { status: 400 });
    }

    const { data, error } = await supabaseAdmin
      .from("bookings")
      .select("preferred_time")
      .eq("preferred_date", date)
      .in("status", ["new", "confirmed"]);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const bookedTimes = data.map((booking) => booking.preferred_time);

    return NextResponse.json({ bookedTimes });
  } catch {
    return NextResponse.json(
      { error: "Unexpected booked slots error" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const fullName = String(body.fullName || "").trim();
    const phone = String(body.phone || "").trim();
    const email = String(body.email || "").trim();
    const service = String(body.service || "").trim();
    const preferredDate = String(body.preferredDate || "").trim();
    const preferredTime = String(body.preferredTime || "").trim();
    const message = String(body.message || "").trim();
    const consent = Boolean(body.consent);

    if (
      !fullName ||
      !phone ||
      !email ||
      !service ||
      !preferredDate ||
      !preferredTime ||
      !consent
    ) {
      return NextResponse.json(
        { error: "Missing required booking fields" },
        { status: 400 }
      );
    }

    const { error } = await supabaseAdmin.from("bookings").insert({
      full_name: fullName,
      phone,
      email,
      service,
      preferred_date: preferredDate,
      preferred_time: preferredTime,
      message,
      status: "new",
    });

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { error: "This time slot is already booked" },
          { status: 409 }
        );
      }

      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const ownerEmail = process.env.OWNER_EMAIL;

    if (resend && ownerEmail) {
      try {
        await resend.emails.send({
          from: "6th Avenue Bookings <onboarding@resend.dev>",
          to: ownerEmail,
          subject: "New Booking Request - 6th Avenue Hair & Beauty",
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; color: #1f1f1f;">
              <div style="background: #1f1f1f; color: white; padding: 24px; border-radius: 20px 20px 0 0;">
                <h1 style="margin: 0; font-size: 24px;">New Booking Request</h1>
                <p style="margin: 8px 0 0; color: #d8c3b0;">6th Avenue Hair & Beauty</p>
              </div>

              <div style="border: 1px solid #eaded7; border-top: 0; padding: 24px; border-radius: 0 0 20px 20px; background: #fffaf7;">
                <p><strong>Name:</strong> ${fullName}</p>
                <p><strong>Phone:</strong> ${phone}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Service:</strong> ${service}</p>
                <p><strong>Preferred date:</strong> ${preferredDate}</p>
                <p><strong>Preferred time:</strong> ${preferredTime}</p>
                <p><strong>Message:</strong></p>
                <div style="background: white; border: 1px solid #eaded7; border-radius: 14px; padding: 16px; line-height: 1.6;">
                  ${message || "No message provided."}
                </div>

                <p style="margin-top: 24px; color: #777; font-size: 13px;">
                  This booking is marked as new in the admin dashboard.
                </p>
              </div>
            </div>
          `,
        });
      } catch {}
    }

    return NextResponse.json({
      success: true,
      message: "Booking request submitted successfully",
    });
  } catch {
    return NextResponse.json(
      { error: "Unexpected booking error" },
      { status: 500 }
    );
  }
}