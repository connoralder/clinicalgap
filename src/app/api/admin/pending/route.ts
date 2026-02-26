import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { requireEnv } from "@/lib/env";

export async function GET(req: Request) {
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

    const { data, error } = await supabase
      .from("problems")
      .select("*")
      .eq("status", "pending")
      .order("created_at", { ascending: false })
      .limit(200);

    if (error) return new NextResponse(error.message, { status: 500 });
    return NextResponse.json({ pending: data ?? [] });
  } catch (e) {
    return new NextResponse(e instanceof Error ? e.message : "Unknown error", { status: 500 });
  }
}

