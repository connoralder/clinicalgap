"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { NavBar } from "@/components/NavBar";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import type { ProblemRow } from "@/lib/types";

const SPECIALTIES = [
  "all",
  "Emergency Medicine",
  "Surgery",
  "Internal Medicine",
  "Pediatrics",
  "Psychiatry",
  "Primary Care",
  "Radiology",
  "Nursing / Ops",
  "Medical Education",
] as const;

export default function ProblemsPage() {
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [problems, setProblems] = useState<ProblemRow[]>([]);
  const [query, setQuery] = useState("");
  const [specialty, setSpecialty] = useState<(typeof SPECIALTIES)[number]>("all");
  const [sort, setSort] = useState<"recent" | "impact" | "collaborators">("recent");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (!supabase) {
        setLoading(false);
        setError("Supabase is not configured yet. Add env vars and deploy again.");
        return;
      }
      setLoading(true);
      setError(null);
      const { data, error } = await supabase
        .from("problems")
        .select("*")
        .eq("status", "approved")
        .limit(200);

      if (cancelled) return;
      if (error) {
        setError(error.message);
        setProblems([]);
      } else {
        setProblems((data ?? []) as ProblemRow[]);
      }
      setLoading(false);
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [supabase]);

  const filtered = useMemo(() => {
    let list = [...problems];
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter((p) => {
        return (
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.specialty.toLowerCase().includes(q) ||
          (p.skills_needed ?? []).some((s) => s.toLowerCase().includes(q))
        );
      });
    }
    if (specialty !== "all") list = list.filter((p) => p.specialty === specialty);
    if (sort === "impact") list.sort((a, b) => (b.impact_score ?? 0) - (a.impact_score ?? 0));
    else if (sort === "collaborators") list.sort((a, b) => (b.collaborators ?? 0) - (a.collaborators ?? 0));
    else list.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    return list;
  }, [problems, query, sort, specialty]);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <NavBar />

      <main className="pt-28 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">Browse Problems</h1>
              <p className="text-gray-500">Public, curated problems. Click to view details and raise your hand.</p>
            </div>
            <div className="flex gap-2">
              <Link
                href="/submit"
                className="inline-flex items-center px-4 py-2 text-sm font-semibold text-white bg-mint-600 rounded-lg hover:bg-mint-700 transition"
              >
                Submit a Problem
              </Link>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl border border-gray-200 p-5 mb-6">
            <div className="flex flex-col lg:flex-row gap-3">
              <div className="flex-1 relative">
                <svg
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search problems…"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none transition text-sm"
                />
              </div>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as typeof sort)}
                className="px-3 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 bg-white focus:border-brand-500 outline-none"
              >
                <option value="recent">Most Recent</option>
                <option value="impact">Highest Impact</option>
                <option value="collaborators">Most Collaborators</option>
              </select>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {SPECIALTIES.map((s) => (
                <button
                  key={s}
                  onClick={() => setSpecialty(s)}
                  className={[
                    "px-2.5 py-1 text-xs rounded-lg border font-medium transition",
                    specialty === s
                      ? "bg-brand-600 text-white border-brand-600"
                      : "bg-white text-gray-600 border-gray-200 hover:border-brand-300 hover:text-gray-900",
                  ].join(" ")}
                >
                  {s === "all" ? "All" : s === "Nursing / Ops" ? "Nursing" : s === "Internal Medicine" ? "IM" : s}
                </button>
              ))}
            </div>
          </div>

          <div className="text-sm text-gray-500 mb-4">
            <span className="font-semibold text-gray-900">{filtered.length}</span> problems found
          </div>

          {loading ? (
            <div className="py-16 text-center text-gray-500">Loading…</div>
          ) : error ? (
            <div className="py-16 text-center">
              <div className="text-gray-900 font-semibold mb-1">Couldn’t load problems</div>
              <div className="text-gray-500 text-sm">{error}</div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-16 text-center text-gray-500">No problems match your filters.</div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((p) => (
                <Link
                  key={p.id}
                  href={`/problems/${p.id}`}
                  className="bg-white rounded-2xl border border-gray-200 p-5 hover:shadow-lg hover:shadow-brand-100 transition"
                >
                  <div className="flex items-start justify-between mb-2.5">
                    <span className="px-2 py-0.5 text-xs font-semibold rounded-md bg-brand-50 text-brand-700">
                      {p.specialty}
                    </span>
                    <span className="px-2 py-0.5 text-xs font-semibold rounded-md bg-amber-50 text-amber-700">
                      {p.status === "approved" ? "Public" : "Pending"}
                    </span>
                  </div>
                  <h3 className="font-semibold text-sm mb-1.5 leading-snug">{p.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed mb-3 line-clamp-2">{p.description}</p>
                  <div className="flex items-center justify-between text-[10px] text-gray-400 pt-2.5 border-t border-gray-100">
                    <span>{p.champion_name ? `Champion: ${p.champion_name}` : "Clinical Champion"}</span>
                    <span className="flex items-center gap-1">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                      {p.collaborators ?? 0}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

