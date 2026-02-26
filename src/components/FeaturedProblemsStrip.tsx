"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import type { ProblemRow } from "@/lib/types";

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
      <section className="py-8 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="h-28 rounded-2xl bg-gray-50 border border-gray-100 animate-pulse" />
        </div>
      </section>
    );
  }

  if (!problems.length) {
    return (
      <section className="py-8 px-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4 bg-gray-50 border border-dashed border-gray-200 rounded-2xl px-5 py-4">
          <div>
            <p className="text-sm font-semibold text-gray-900">No public problems yet.</p>
            <p className="text-xs text-gray-500">
              Once you approve a submission, it will show up here and in the full database.
            </p>
          </div>
          <Link
            href="/submit"
            className="inline-flex items-center px-3 py-1.5 text-xs font-semibold text-white bg-mint-600 rounded-lg hover:bg-mint-700 transition"
          >
            Submit a problem
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">
            A few problems live in the database
          </h2>
          <Link href="/problems" className="text-xs font-medium text-brand-700 hover:text-brand-900">
            Browse all →
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {problems.map((p) => (
            <Link
              key={p.id}
              href={`/problems/${p.id}`}
              className="group bg-white rounded-2xl border border-gray-200 p-4 hover:border-brand-300 hover:shadow-md transition"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="px-2 py-0.5 text-[11px] font-semibold rounded-md bg-brand-50 text-brand-700">
                  {p.specialty}
                </span>
                <span className="text-[10px] text-gray-400">
                  {new Date(p.created_at).toLocaleDateString(undefined, {
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </div>
              <div className="text-sm font-semibold mb-1 line-clamp-2 group-hover:text-gray-900">
                {p.title}
              </div>
              <p className="text-xs text-gray-500 line-clamp-3 mb-3">{p.description}</p>
              <div className="flex items-center justify-between text-[10px] text-gray-400">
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
      </div>
    </section>
  );
}

