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
            <div className="flex gap-2 mb-4">
              <button
                className={[
                  "flex-1 py-2 text-sm font-semibold rounded-lg border transition",
                  mode === "signin"
                    ? "bg-brand-600 text-white border-brand-600"
                    : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50",
                ].join(" ")}
                onClick={() => setMode("signin")}
              >
                Log in
              </button>
              <button
                className={[
                  "flex-1 py-2 text-sm font-semibold rounded-lg border transition",
                  mode === "signup"
                    ? "bg-mint-600 text-white border-mint-600"
                    : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50",
                ].join(" ")}
                onClick={() => setMode("signup")}
              >
                Sign up
              </button>
            </div>

            <div className="space-y-3">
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
                placeholder="Password"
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

