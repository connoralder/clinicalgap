"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export function NavBar() {
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getUser().then(({ data }) => setEmail(data.user?.email ?? null));
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user?.email ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, [supabase]);

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-lg border-b border-gray-100 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
              />
            </svg>
          </div>
          <span className="font-bold text-lg">ClinicalGap</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <Link href="/problems" className="hover:text-gray-900 transition">
            Find a Problem
          </Link>
          <Link href="/submit" className="hover:text-gray-900 transition">
            Submit a Problem
          </Link>
          <Link href="/#why-submit" className="hover:text-gray-900 transition">
            Why Submit
          </Link>
          <a
            href="https://mdplus.community/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-gray-900 transition flex items-center gap-1"
          >
            <svg className="w-4 h-4" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <path d="M1 9h4V5h4v4h4v4H9v4H5v-4H1V9z" fill="#2B5BAF" />
              <path d="M9 5h4V1h4v4h4v4h-4v4h-4V9H9V5z" fill="#E8B62B" />
            </svg>
            <span className="font-extrabold tracking-tight text-[#1a2456]">
              MD<span className="font-semibold text-[#1a2456]">plus</span>
            </span>
          </a>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/problems"
            className="hidden sm:inline-flex items-center px-4 py-2 text-sm font-semibold text-white bg-brand-600 rounded-lg hover:bg-brand-700 transition"
          >
            Browse
          </Link>
          <Link
            href="/submit"
            className="inline-flex items-center px-4 py-2 text-sm font-semibold text-white bg-mint-600 rounded-lg hover:bg-mint-700 transition"
          >
            Submit
          </Link>
          {supabase ? (
            email ? (
              <button
                className="hidden md:inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition"
                onClick={async () => {
                  await supabase.auth.signOut();
                }}
                title={`Signed in as ${email}`}
              >
                Sign out
              </button>
            ) : (
              <Link
                href="/login"
                className="hidden md:inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition"
              >
                Log in
              </Link>
            )
          ) : null}
        </div>
      </div>
    </nav>
  );
}

