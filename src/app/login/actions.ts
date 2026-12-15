"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { headers } from "next/headers";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { safeReturnPath } from "@/lib/safe-return-path";

function credentials(form: FormData) {
  const email = form.get("email");
  const password = form.get("password");
  if (typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return;
  if (typeof password !== "string" || !password || password.length > 1024) return;
  return { email: email.trim(), password };
}

export async function login(_prevState: unknown, formData: FormData) {
  if (rateLimit(`login:${clientIp(await headers())}`, { max: 10, windowMs: 60_000 })) {
    return { error: "Too many attempts. Try again in a minute." };
  }
  const input = credentials(formData);
  if (!input) return { error: "Enter a valid email and password." };
  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithPassword(input);
    if (error) return { error: "We couldn’t sign you in. Check your email and password." };
  } catch {
    return { error: "Sign-in is temporarily unavailable. Try again later." };
  }

  revalidatePath("/", "layout");
  redirect(safeReturnPath(formData.get("returnTo")));
}

export async function signup(_prevState: unknown, formData: FormData) {
  if (rateLimit(`signup:${clientIp(await headers())}`, { max: 5, windowMs: 10 * 60_000 })) {
    return { error: "Too many attempts. Try again in a few minutes." };
  }
  const input = credentials(formData);
  const name = formData.get("name");
  if (typeof name !== "string" || !name.trim() || name.length > 120 || !input || input.password.length < 12) {
    return { error: "Enter your name, a valid email and a password of at least 12 characters." };
  }
  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.signUp({
      ...input,
      options: { data: { full_name: name.trim() } },
    });
    if (error && error.code !== "user_already_exists" && error.code !== "email_exists") {
      return { error: "We couldn’t create an account. Try again or use a different password." };
    }
  } catch {
    return { error: "Account creation is temporarily unavailable. Try again later." };
  }
  return { success: "If you can register with that address, we’ll send a confirmation link." };
}
