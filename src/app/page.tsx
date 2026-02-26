import Link from "next/link";
import { NavBar } from "@/components/NavBar";
import { FeaturedProblemsStrip } from "@/components/FeaturedProblemsStrip";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <NavBar />

      <section className="hero-gradient pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 text-sm text-gray-500 mb-8">
            Powered by the
            <a
              href="https://mdplus.community/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:opacity-80 transition"
            >
              <svg className="w-4 h-4" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                <path d="M1 9h4V5h4v4h4v4H9v4H5v-4H1V9z" fill="#2B5BAF" />
                <path d="M9 5h4V1h4v4h4v4h-4v4h-4V9H9V5z" fill="#E8B62B" />
              </svg>
              <span className="font-extrabold tracking-tight text-[#1a2456]">
                MD<span className="font-semibold">plus</span>
              </span>
            </a>
            community
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6">
            People want to build.
            <br />
            <span className="gradient-text">Start from a real problem.</span>
          </h1>

          <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-12 leading-relaxed">
            A community-driven database of clinical, operational, and med-ed problems. Find something worth solving, or
            submit a problem you&apos;ve seen firsthand.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 max-w-lg mx-auto mb-16">
            <Link
              href="/problems"
              className="group flex flex-col items-center gap-3 p-6 rounded-2xl border-2 border-brand-600 bg-brand-600 hover:bg-brand-700 hover:border-brand-700 shadow-lg shadow-brand-600/30 transition-all text-white"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <div className="text-lg font-bold">Find a problem</div>
              <div className="text-sm text-white/80">Browse the database</div>
            </Link>

            <Link
              href="/submit"
              className="group flex flex-col items-center gap-3 p-6 rounded-2xl border-2 border-mint-600 bg-mint-600 hover:bg-mint-700 hover:border-mint-700 shadow-lg shadow-mint-600/30 transition-all text-white"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <div className="text-lg font-bold">Submit a problem</div>
              <div className="text-sm text-white/80">Share what you&apos;ve seen in clinic</div>
            </Link>
          </div>

          <div className="grid grid-cols-4 gap-6 max-w-xl mx-auto">
            <div>
              <div className="text-3xl font-bold text-gray-900">0+</div>
              <div className="text-sm text-gray-500 mt-1">Live problems</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900">18</div>
              <div className="text-sm text-gray-500 mt-1">Specialties</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900">0</div>
              <div className="text-sm text-gray-500 mt-1">Active teams</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900">0</div>
              <div className="text-sm text-gray-500 mt-1">Champions</div>
            </div>
          </div>
        </div>
      </section>

      <FeaturedProblemsStrip />

      <section id="why-submit" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Why submit a problem?</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              You&apos;re not tossing an idea into the void. You&apos;re putting your name on a real problem and inviting the
              right people to work on it with you.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
              <div className="w-9 h-9 rounded-lg bg-brand-50 flex items-center justify-center mb-3">
                <svg className="w-5 h-5 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <div className="font-semibold text-sm mb-1">You don&apos;t have to recruit alone</div>
              <div className="text-xs text-gray-500">
                People who care about your problem can raise their hand from anywhere. You decide who actually joins.
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
              <div className="w-9 h-9 rounded-lg bg-mint-50 flex items-center justify-center mb-3">
                <svg className="w-5 h-5 text-mint-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div className="font-semibold text-sm mb-1">Proof it&apos;s not just you</div>
              <div className="text-xs text-gray-500">
                When others say “we see this too”, you suddenly have a multi-site problem statement instead of a personal
                annoyance.
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
              <div className="w-9 h-9 rounded-lg bg-purple-50 flex items-center justify-center mb-3">
                <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <div className="font-semibold text-sm mb-1">You get visible credit</div>
              <div className="text-xs text-gray-500">
                Your name stays attached as the Clinical Champion. That matters for applications, CVs, and future work.
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
              <div className="w-9 h-9 rounded-lg bg-amber-50 flex items-center justify-center mb-3">
                <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
              <div className="font-semibold text-sm mb-1">You set the pace</div>
              <div className="text-xs text-gray-500">
                Start with a small circle, or open it up to the whole community later. You&apos;re in control the whole time.
              </div>
            </div>
          </div>

          <div className="mt-10 bg-brand-950 rounded-2xl p-8 text-center">
            <p className="text-xl sm:text-2xl font-bold text-white mb-2">
              The riskiest outcome isn&apos;t idea theft. It&apos;s never getting around to building anything.
            </p>
            <p className="text-brand-300 text-sm max-w-lg mx-auto">
              Most of us notice problems on the wards and then move on. Submitting is a small, public way of saying:
              &quot;This one matters enough that I&apos;m willing to do something about it.&quot;
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-100 py-10 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-brand-600 flex items-center justify-center">
                <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <span className="font-bold text-sm">ClinicalGap</span>
            </div>
            <span className="text-gray-300 text-sm">x</span>
            <a href="https://mdplus.community/" target="_blank" rel="noreferrer" className="hover:opacity-80 transition">
              <span className="font-extrabold tracking-tight text-[#1a2456] text-sm">
                MD<span className="font-semibold">plus</span>
              </span>
            </a>
          </div>
          <p className="text-xs text-gray-400">
            Built for physician-innovators. Community-led project.
          </p>
        </div>
      </footer>
    </div>
  );
}
