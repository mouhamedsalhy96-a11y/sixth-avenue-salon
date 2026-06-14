import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

function isAdminAuthenticated(request: Request) {
  const cookieHeader = request.headers.get("cookie") || "";
  return cookieHeader.includes("admin_session=authenticated");
}

const allowedStatuses = ["new", "confirmed", "completed", "cancelled"];

export async function GET(request: Request) {
  if (!isAdminAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { data, error } = await supabaseAdmin
      .from("bookings")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ bookings: data || [] });
  } catch {
    return NextResponse.json(
      { error: "Unexpected bookings fetch error" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  if (!isAdminAuthenticated(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();

    const id = String(body.id || "");
    const status = String(body.status || "");

    if (!id || !allowedStatuses.includes(status)) {
      return NextResponse.json(
        { error: "Invalid booking update" },
        { status: 400 }
      );
    }

    const { error } = await supabaseAdmin
      .from("bookings")
      .update({ status })
      .eq("id", id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Unexpected booking update error" },
      { status: 500 }
    );
  }
}