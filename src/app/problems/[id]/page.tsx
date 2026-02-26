"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { NavBar } from "@/components/NavBar";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import type { ProblemRow } from "@/lib/types";

type Props = { params: { id: string } };

export default function ProblemDetailPage({ params }: Props) {
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [problem, setProblem] = useState<ProblemRow | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (!supabase) {
        setLoading(false);
        setError("Supabase is not configured yet.");
        return;
      }
      setLoading(true);
      setError(null);
      const { data, error } = await supabase
        .from("problems")
        .select("*")
        .eq("id", params.id)
        .eq("status", "approved")
        .maybeSingle();

      if (cancelled) return;
      if (error) {
        setError(error.message);
        setProblem(null);
      } else {
        setProblem((data ?? null) as ProblemRow | null);
      }
      setLoading(false);
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [params.id, supabase]);

  async function submitInterest() {
    if (!supabase) return;
    if (!problem) return;
    setError(null);
    if (!name.trim() || !email.trim()) {
      setError("Please include your name and email.");
      return;
    }

    const { error } = await supabase.from("interest_requests").insert({
      problem_id: problem.id,
      name: name.trim(),
      email: email.trim(),
      message: message.trim() ? message.trim() : null,
    });

    if (error) {
      setError(error.message);
      return;
    }

    setSent(true);
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <NavBar />

      <main className="pt-28 pb-16 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="mb-6">
            <Link href="/problems" className="text-sm text-gray-500 hover:text-gray-900 transition">
              ← Back to problems
            </Link>
          </div>

          {loading ? (
            <div className="py-16 text-center text-gray-500">Loading…</div>
          ) : error ? (
            <div className="py-16 text-center">
              <div className="text-gray-900 font-semibold mb-1">Couldn’t load this problem</div>
              <div className="text-gray-500 text-sm">{error}</div>
            </div>
          ) : !problem ? (
            <div className="py-16 text-center text-gray-500">Not found.</div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8">
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-brand-50 text-brand-700">
                  {problem.specialty}
                </span>
                <span className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-amber-50 text-amber-700">
                  Approved
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">{problem.title}</h1>

              <div className="flex items-center gap-2 p-3 rounded-xl bg-amber-50/60 border border-amber-200/60 mb-6">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 text-sm font-bold">
                  {(problem.champion_name ?? "C")
                    .split(" ")
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold">
                    {problem.champion_name ?? "Clinical Champion"}
                    <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-100 text-amber-800">
                      Champion
                    </span>
                  </div>
                  <div className="text-xs text-gray-500">
                    {problem.champion_role ?? "Member"}{" "}
                    {problem.champion_institution ? `· ${problem.champion_institution}` : ""}
                  </div>
                </div>
              </div>

              <div className="space-y-5 text-sm">
                <div>
                  <div className="text-xs font-semibold text-gray-900 uppercase tracking-wide mb-2">The Problem</div>
                  <p className="text-gray-600 leading-relaxed">{problem.description}</p>
                </div>

                {problem.context ? (
                  <div>
                    <div className="text-xs font-semibold text-gray-900 uppercase tracking-wide mb-2">Context</div>
                    <p className="text-gray-600 leading-relaxed">{problem.context}</p>
                  </div>
                ) : null}

                {problem.current_gap ? (
                  <div>
                    <div className="text-xs font-semibold text-gray-900 uppercase tracking-wide mb-2">Current Gap</div>
                    <p className="text-gray-600 leading-relaxed">{problem.current_gap}</p>
                  </div>
                ) : null}

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Solution Type</div>
                    <div className="flex flex-wrap gap-1.5">
                      {(problem.solution_type ?? ["Software / App"]).map((s) => (
                        <span key={s} className="px-2.5 py-1 text-xs rounded-lg bg-mint-100 text-mint-800 font-medium">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Skills Needed</div>
                    <div className="flex flex-wrap gap-1.5">
                      {(problem.skills_needed ?? []).length ? (
                        problem.skills_needed!.map((s) => (
                          <span key={s} className="px-2.5 py-1 text-xs rounded-lg bg-brand-50 text-brand-800 font-medium">
                            {s}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-gray-400">Open-ended</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="border border-brand-200 rounded-xl p-5 bg-brand-50/30">
                  <h2 className="text-sm font-semibold text-gray-900 mb-1">Raise your hand</h2>
                  <p className="text-xs text-gray-500 mb-4">
                    Want to help? Add your name and email and we’ll route it to the Clinical Champion.
                  </p>

                  {sent ? (
                    <div className="text-center py-4">
                      <div className="w-12 h-12 rounded-full bg-mint-100 flex items-center justify-center mx-auto mb-3">
                        <svg className="w-6 h-6 text-mint-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <p className="font-semibold text-gray-900 mb-1">Submitted!</p>
                      <p className="text-sm text-gray-500">Thanks — we’ll follow up if there’s a fit.</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="grid sm:grid-cols-2 gap-3">
                        <input
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          type="text"
                          placeholder="Your name"
                          className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none"
                        />
                        <input
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          type="email"
                          placeholder="Email"
                          className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none"
                        />
                      </div>
                      <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        rows={3}
                        placeholder="Optional: what can you contribute?"
                        className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none resize-none"
                      />
                      <button
                        onClick={submitInterest}
                        className="w-full py-2.5 bg-brand-600 text-white font-semibold rounded-lg hover:bg-brand-700 transition text-sm"
                      >
                        Submit
                      </button>
                      {error ? <div className="text-sm text-red-600">{error}</div> : null}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

