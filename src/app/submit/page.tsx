"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { NavBar } from "@/components/NavBar";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

const SPECIALTIES = [
  "Emergency Medicine",
  "Surgery",
  "Internal Medicine",
  "Pediatrics",
  "Psychiatry",
  "Primary Care",
  "Radiology",
  "Nursing / Ops",
  "Medical Education",
  "Other",
] as const;

export default function SubmitPage() {
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const [loadingSession, setLoadingSession] = useState(true);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [specialty, setSpecialty] = useState<(typeof SPECIALTIES)[number]>("Primary Care");
  const [description, setDescription] = useState("");
  const [championName, setChampionName] = useState("");
  const [championRoleInstitution, setChampionRoleInstitution] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (!supabase) {
        setLoadingSession(false);
        return;
      }
      const { data } = await supabase.auth.getUser();
      if (cancelled) return;
      setUserEmail(data.user?.email ?? null);
      setLoadingSession(false);
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [supabase]);

  async function onSubmit() {
    setError(null);
    if (!supabase) {
      setError("Supabase is not configured yet.");
      return;
    }
    const { data } = await supabase.auth.getUser();
    if (!data.user) {
      setError("Please log in first.");
      return;
    }
    if (!title.trim() || !description.trim() || !championName.trim()) {
      setError("Please include a title, a short description, and your name.");
      return;
    }

    const { error } = await supabase.from("problems").insert({
      title: title.trim(),
      specialty,
      description: description.trim(),
      status: "pending",
      champion_name: championName.trim(),
      champion_role: championRoleInstitution.trim() ? championRoleInstitution.trim() : null,
      champion_email: data.user.email ?? null,
      created_by: data.user.id,
      impact_score: 7,
      validated_by: 0,
      collaborators: 0,
    });

    if (error) {
      setError(error.message);
      return;
    }

    setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <NavBar />

      <main className="pt-28 pb-16 px-4">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold tracking-tight mb-2">Submit a Problem</h1>
            <p className="text-gray-500">
              Takes 2 minutes. Submissions are reviewed before becoming public.
            </p>
          </div>

          {loadingSession ? (
            <div className="py-16 text-center text-gray-500">Loading…</div>
          ) : !supabase ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-6 text-center">
              <div className="font-semibold mb-1">Supabase not configured</div>
              <div className="text-sm text-gray-500">Add env vars to connect the backend.</div>
            </div>
          ) : !userEmail ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-6 text-center">
              <div className="font-semibold mb-1">Log in to submit</div>
              <div className="text-sm text-gray-500 mb-4">
                Browsing is public, but submissions require an account to prevent spam.
              </div>
              <Link
                href="/login"
                className="inline-flex items-center px-4 py-2 text-sm font-semibold text-white bg-brand-600 rounded-lg hover:bg-brand-700 transition"
              >
                Log in / Sign up
              </Link>
            </div>
          ) : submitted ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-mint-100 flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-mint-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-lg font-bold mb-2">Submitted!</p>
              <p className="text-gray-600">
                Thanks — I’ll verify this submission and email you when it’s ready to publish.
              </p>
              <p className="text-gray-500 mt-1">— Connor</p>
              <div className="mt-6">
                <Link href="/problems" className="text-brand-700 hover:underline text-sm">
                  Browse public problems
                </Link>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">What’s the problem?</label>
                  <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Patients can’t get cost estimates before a visit"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none transition text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Category</label>
                  <select
                    value={specialty}
                    onChange={(e) => setSpecialty(e.target.value as (typeof SPECIALTIES)[number])}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-600 bg-white focus:border-brand-500 outline-none"
                  >
                    {SPECIALTIES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Describe it in a few sentences</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                    placeholder="Who does this affect? How often? Why do current solutions fall short?"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none transition text-sm resize-none"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Your name</label>
                    <input
                      value={championName}
                      onChange={(e) => setChampionName(e.target.value)}
                      placeholder="Connor Alder"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none transition text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Role / institution (optional)</label>
                    <input
                      value={championRoleInstitution}
                      onChange={(e) => setChampionRoleInstitution(e.target.value)}
                      placeholder="MS2, MD+ community"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none transition text-sm"
                    />
                  </div>
                </div>
                <button
                  onClick={onSubmit}
                  className="w-full py-3.5 bg-brand-600 text-white font-semibold rounded-xl hover:bg-brand-700 shadow-lg shadow-brand-600/25 transition text-sm"
                >
                  Submit for review
                </button>
                {error ? <div className="text-sm text-red-600">{error}</div> : null}
                <p className="text-xs text-gray-400 text-center">
                  Signed in as <span className="font-medium text-gray-500">{userEmail}</span>
                </p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

