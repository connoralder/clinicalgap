"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { NavBar } from "@/components/NavBar";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export default function LoginPage() {
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function signInWithGoogle() {
    setError(null);
    setStatus(null);
    if (!supabase) {
      setError("Supabase is not configured yet.");
      return;
    }
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
    });
    if (error) setError(error.message);
  }

  async function onSubmit() {
    setError(null);
    setStatus(null);
    if (!supabase) {
      setError("Supabase is not configured yet.");
      return;
    }
    if (!email.trim() || !password.trim()) {
      setError("Please enter an email and password.");
      return;
    }
    if (mode === "signin") {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) setError(error.message);
      else setStatus("Signed in. You can now submit problems.");
    } else {
      const { error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
      });
      if (error) setError(error.message);
      else setStatus("Account created. You may need to confirm your email (depending on Supabase settings).");
    }
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <NavBar />

      <main className="pt-28 pb-16 px-4">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold tracking-tight mb-2">
              {mode === "signin" ? "Log in" : "Create an account"}
            </h1>
            <p className="text-gray-500 text-sm">
              Log in to submit problems (submissions are reviewed before public).
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <div className="space-y-3">
              <button
                type="button"
                onClick={signInWithGoogle}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition"
              >
                <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-white">
                  <svg viewBox="0 0 24 24" className="w-4 h-4">
                    <path
                      fill="#EA4335"
                      d="M12 10.8v3.84h5.38C16.8 16.9 14.64 18.3 12 18.3c-3.45 0-6.25-2.8-6.25-6.25S8.55 5.8 12 5.8c1.66 0 3.16.63 4.3 1.66l2.7-2.7C17.4 3.2 14.86 2.1 12 2.1 6.93 2.1 2.8 6.23 2.8 11.3S6.93 20.5 12 20.5c5.07 0 9.2-4.13 9.2-9.2 0-.5-.05-.98-.13-1.45H12z"
                    />
                  </svg>
                </span>
                Continue with Google
              </button>

              <div className="flex items-center gap-3 my-3">
                <div className="h-px flex-1 bg-gray-200" />
                <span className="text-[11px] uppercase tracking-wide text-gray-400">or continue with email</span>
                <div className="h-px flex-1 bg-gray-200" />
              </div>

              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="Email"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none transition text-sm"
              />
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                placeholder={mode === "signin" ? "Password" : "Create a password"}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none transition text-sm"
              />
              <button
                onClick={onSubmit}
                className={[
                  "w-full py-3 rounded-xl font-semibold text-sm text-white transition",
                  mode === "signin" ? "bg-brand-600 hover:bg-brand-700" : "bg-mint-600 hover:bg-mint-700",
                ].join(" ")}
              >
                {mode === "signin" ? "Log in" : "Create account"}
              </button>
              <div className="text-xs text-gray-500">
                {mode === "signin" ? (
                  <>
                    Don&apos;t have an account yet?{" "}
                    <button
                      type="button"
                      onClick={() => setMode("signup")}
                      className="text-brand-700 hover:underline font-medium"
                    >
                      Create one
                    </button>
                    .
                  </>
                ) : (
                  <>
                    Already have an account?{" "}
                    <button
                      type="button"
                      onClick={() => setMode("signin")}
                      className="text-brand-700 hover:underline font-medium"
                    >
                      Log in
                    </button>
                    .
                  </>
                )}
              </div>
              {error ? <div className="text-sm text-red-600">{error}</div> : null}
              {status ? <div className="text-sm text-mint-700">{status}</div> : null}
            </div>

            <div className="mt-5 text-xs text-gray-500">
              Prefer to browse without logging in?{" "}
              <Link href="/problems" className="text-brand-700 hover:underline">
                Browse problems
              </Link>
              .
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

