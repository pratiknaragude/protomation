import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { safeReturnPath } from "@/lib/safe-return-path";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const redirectTo = safeReturnPath(searchParams.get("redirect"));

  let destination = "/login?error=auth_failed";
  if (code && code.length <= 2048) {
    try {
      const supabase = await createClient();
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (!error) destination = redirectTo;
    } catch {
      // Missing auth configuration or an unavailable provider uses the same error page.
    }
  }
  return NextResponse.redirect(new URL(destination, origin), {
    headers: { "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer" },
  });
}
