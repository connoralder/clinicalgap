"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { NavBar } from "@/components/NavBar";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import type { ProblemRow } from "@/lib/types";

export default function AdminPage() {
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [me, setMe] = useState<{ email: string; accessToken: string } | null>(null);
  const [pending, setPending] = useState<ProblemRow[]>([]);

  async function loadPending(accessToken: string) {
    const res = await fetch("/api/admin/pending", {
      headers: {
        authorization: `Bearer ${accessToken}`,
      },
    });
    if (!res.ok) {
      const txt = await res.text();
      throw new Error(txt || "Failed to load pending queue.");
    }
    const json = (await res.json()) as { pending: ProblemRow[] };
    setPending(json.pending ?? []);
  }

  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (!supabase) {
        setLoading(false);
        setError("Supabase is not configured.");
        return;
      }
      const [{ data: userData }, { data: sessionData }] = await Promise.all([
        supabase.auth.getUser(),
        supabase.auth.getSession(),
      ]);

      if (cancelled) return;
      const email = userData.user?.email;
      const accessToken = sessionData.session?.access_token;
      if (email && accessToken) setMe({ email, accessToken });
      else setMe(null);

      if (cancelled) return;
      if (accessToken) {
        try {
          await loadPending(accessToken);
        } catch (e) {
          setError(e instanceof Error ? e.message : "Failed to load pending queue.");
          setPending([]);
        }
      } else {
        setPending([]);
      }
      setLoading(false);
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [supabase]);

  async function action(id: string, newStatus: "approved" | "rejected") {
    setError(null);
    if (!me) {
      setError("Log in first.");
      return;
    }
    const res = await fetch("/api/admin/problem-status", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${me.accessToken}`,
      },
      body: JSON.stringify({ id, status: newStatus }),
    });
    if (!res.ok) {
      const txt = await res.text();
      setError(txt || "Request failed.");
      return;
    }
    try {
      await loadPending(me.accessToken);
    } catch (e) {
      setPending((prev) => prev.filter((p) => p.id !== id));
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <NavBar />

      <main className="pt-28 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-end justify-between gap-6 mb-6">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight mb-2">Admin review</h1>
              <p className="text-gray-500 text-sm">
                Pending submissions queue. Approve to publish publicly.
              </p>
            </div>
            <Link href="/problems" className="text-sm text-gray-500 hover:text-gray-900 transition">
              Browse public →
            </Link>
          </div>

          {loading ? (
            <div className="py-16 text-center text-gray-500">Loading…</div>
          ) : !supabase ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-6 text-center">
              <div className="font-semibold mb-1">Supabase not configured</div>
              <div className="text-sm text-gray-500">Add env vars to connect the backend.</div>
            </div>
          ) : !me ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-6 text-center">
              <div className="font-semibold mb-1">Log in required</div>
              <div className="text-sm text-gray-500 mb-4">This page is only for Connor.</div>
              <Link
                href="/login"
                className="inline-flex items-center px-4 py-2 text-sm font-semibold text-white bg-brand-600 rounded-lg hover:bg-brand-700 transition"
              >
                Log in
              </Link>
            </div>
          ) : (
            <>
              {error ? (
                <div className="mb-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl p-3">
                  {error}
                </div>
              ) : null}

              {pending.length === 0 ? (
                <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center text-gray-500">
                  No pending submissions right now.
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-4">
                  {pending.map((p) => (
                    <div key={p.id} className="bg-white rounded-2xl border border-gray-200 p-5">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div className="text-xs font-semibold text-gray-500">{p.specialty}</div>
                        <div className="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-full">
                          Pending
                        </div>
                      </div>
                      <div className="font-semibold mb-2">{p.title}</div>
                      <div className="text-sm text-gray-600 mb-3 line-clamp-2">{p.description}</div>
                      <div className="text-xs text-gray-500 mb-4">
                        Submitted by{" "}
                        <span className="font-medium text-gray-700">
                          {p.champion_name ?? "Unknown"}
                        </span>
                        {p.champion_email ? ` (${p.champion_email})` : ""}
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => action(p.id, "approved")}
                          className="flex-1 py-2 text-sm font-semibold rounded-xl bg-mint-600 text-white hover:bg-mint-700 transition"
                        >
                          Approve & publish
                        </button>
                        <button
                          onClick={() => action(p.id, "rejected")}
                          className="px-4 py-2 text-sm font-semibold rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 transition"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}

