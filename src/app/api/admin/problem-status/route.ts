import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { requireEnv } from "@/lib/env";

type Body = { id?: string; status?: "approved" | "rejected" };

export async function POST(req: Request) {
  try {
    const adminEmail = requireEnv("ADMIN_EMAIL").toLowerCase();
    const authHeader = req.headers.get("authorization") ?? "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice("Bearer ".length) : null;
    if (!token) return new NextResponse("Missing auth token.", { status: 401 });

    const supabase = createSupabaseAdminClient();
    const { data: userData, error: userErr } = await supabase.auth.getUser(token);
    if (userErr) return new NextResponse(userErr.message, { status: 401 });

    const email = userData.user?.email?.toLowerCase();
    if (!email || email !== adminEmail) return new NextResponse("Forbidden.", { status: 403 });

    const body = (await req.json()) as Body;
    if (!body.id || (body.status !== "approved" && body.status !== "rejected")) {
      return new NextResponse("Invalid body.", { status: 400 });
    }

    const { error } = await supabase.from("problems").update({ status: body.status }).eq("id", body.id);
    if (error) return new NextResponse(error.message, { status: 500 });

    return NextResponse.json({ ok: true });
  } catch (e) {
    return new NextResponse(e instanceof Error ? e.message : "Unknown error", { status: 500 });
  }
}

