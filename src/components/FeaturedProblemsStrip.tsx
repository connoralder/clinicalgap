"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import type { ProblemRow } from "@/lib/types";

const ACCENT = [
  "border-l-brand-500",
  "border-l-mint-500",
  "border-l-amber-400",
] as const;

export function FeaturedProblemsStrip() {
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const [problems, setProblems] = useState<ProblemRow[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (!supabase) {
        setProblems([]);
        return;
      }
      const { data } = await supabase
        .from("problems")
        .select("*")
        .eq("status", "approved")
        .order("created_at", { ascending: false })
        .limit(3);
      if (cancelled) return;
      setProblems((data ?? []) as ProblemRow[]);
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [supabase]);

  if (problems === null) {
    return (
      <section className="py-14 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-48 rounded-2xl bg-white border border-gray-100 animate-pulse" />
          ))}
        </div>
      </section>
    );
  }

  if (!problems.length) {
    return (
      <section className="py-14 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border-2 border-dashed border-gray-200 rounded-2xl p-10 text-center">
            <div className="text-4xl mb-3">🔬</div>
            <p className="text-lg font-bold text-gray-900 mb-1">The database is empty — for now.</p>
            <p className="text-sm text-gray-500 mb-5 max-w-md mx-auto">
              Be the first to submit a clinical problem you&apos;ve seen. Once approved, it shows up here for the whole community.
            </p>
            <Link
              href="/submit"
              className="inline-flex items-center px-5 py-2.5 text-sm font-semibold text-white bg-mint-600 rounded-xl hover:bg-mint-700 transition shadow-sm"
            >
              Submit the first problem →
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-14 px-4 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">Live in the database</h2>
            <p className="text-sm text-gray-500">Real problems submitted by students and clinicians.</p>
          </div>
          <Link
            href="/problems"
            className="hidden sm:inline-flex items-center px-4 py-2 text-sm font-semibold text-brand-700 bg-brand-50 rounded-lg hover:bg-brand-100 transition"
          >
            Browse all →
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {problems.map((p, i) => (
            <Link
              key={p.id}
              href={`/problems/${p.id}`}
              className={`group bg-white rounded-2xl border border-gray-200 border-l-4 ${ACCENT[i % ACCENT.length]} p-5 hover:shadow-lg hover:shadow-brand-50 transition-all`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="px-2.5 py-0.5 text-xs font-semibold rounded-md bg-brand-50 text-brand-700">
                  {p.specialty}
                </span>
                <span className="text-[10px] text-gray-400">
                  {new Date(p.created_at).toLocaleDateString(undefined, {
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </div>

              <h3 className="text-base font-bold mb-2 leading-snug group-hover:text-brand-700 transition line-clamp-2">
                {p.title}
              </h3>

              <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-3">{p.description}</p>

              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 text-[10px] font-bold">
                    {(p.champion_name ?? "C")
                      .split(" ")
                      .filter(Boolean)
                      .slice(0, 2)
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <span className="text-xs text-gray-600 font-medium">{p.champion_name ?? "Champion"}</span>
                </div>
                <span className="text-xs text-brand-600 font-medium opacity-0 group-hover:opacity-100 transition">
                  View →
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-5 text-center sm:hidden">
          <Link
            href="/problems"
            className="inline-flex items-center px-4 py-2 text-sm font-semibold text-brand-700 bg-brand-50 rounded-lg hover:bg-brand-100 transition"
          >
            Browse all problems →
          </Link>
        </div>
      </div>
    </section>
  );
}
