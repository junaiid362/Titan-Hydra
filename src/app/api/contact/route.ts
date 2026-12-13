import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { getSupabaseServerClient } from "@/lib/supabase";

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are all required." },
        { status: 400 }
      );
    }

    if (!email.includes("@")) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const messageId = crypto.randomUUID();
    const supabase = getSupabaseServerClient();
    let persisted: "supabase" | "local" = "local";

    if (supabase) {
      const { error } = await supabase.from("contact_messages").insert({
        id: messageId,
        name,
        email,
        message,
      });

      if (!error) {
        persisted = "supabase";
      } else {
        console.error(
          "[POST /api/contact] Supabase insert error:",
          error.message
        );
      }
    }

    return NextResponse.json(
      {
        ok: true,
        id: messageId,
        persisted,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/contact] Unexpected error:", error);
    return NextResponse.json(
      { error: "Invalid contact submission." },
      { status: 400 }
    );
  }
}
