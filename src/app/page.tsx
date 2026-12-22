import Link from "next/link";
import { papers } from "@/lib/data";
import PaperLinks from "@/components/PaperLinks";
import AwardBadge from "@/components/AwardBadge";

const basePath =
  process.env.NODE_ENV === "production" ? "/PHD-Research-Website" : "";

export default function Home() {
  const sortedPapers = [...papers].sort((a, b) => b.year - a.year);

  return (
    <>
      {/* Hero */}
      <section className="bg-blue-800 text-white">
        <div className="mx-auto max-w-4xl px-6 py-16">
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-start">
          <div className="shrink-0">
            <img
              src={`${basePath}/images/guy-profile-2027.jpg`}
              alt="Guy Stephane Waffo Dzuyo"
              className="h-56 w-56 rounded-none object-cover shadow-[0_18px_40px_-8px_rgba(0,10,30,0.65),0_4px_10px_rgba(0,10,30,0.4)] outline outline-1 -outline-offset-1 outline-white/15 sm:h-64 sm:w-64"
            />
          </div>
          <div>
            <h1 className="hero-title mb-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Guy Stephane{" "}
              <span className="text-blue-200">Waffo Dzuyo</span>
            </h1>
            <p className="mb-2 text-xl text-blue-100">
              PhD Candidate in Artificial Intelligence
            </p>
            <p className="mb-6 text-blue-200/80">
              LORIA, CNRS, Universite de Lorraine &middot; Forvis Mazars
            </p>
            <p className="max-w-2xl text-base leading-relaxed text-blue-50/90">
              My research sits at the intersection of Natural Language Processing
              and Financial Analysis. I develop AI methods for auditing —
              classifying companies by industry sector and detecting financial
              fraud through multimodal LLM-based analysis.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="mailto:guywaffo@gmail.com"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/30 px-3 py-1.5 text-sm text-white/80 transition-colors hover:border-blue-200 hover:text-white"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Get in touch
              </a>
              <a
                href="https://github.com/Waguy02"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/30 px-3 py-1.5 text-sm text-white/80 transition-colors hover:border-blue-200 hover:text-white"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/waguy02"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/30 px-3 py-1.5 text-sm text-white/80 transition-colors hover:border-blue-200 hover:text-white"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
              <a
                href="https://scholar.google.com/citations?hl=fr&user=j21NBlEAAAAJ"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/30 px-3 py-1.5 text-sm text-white/80 transition-colors hover:border-blue-200 hover:text-white"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 100 14 7 7 0 000-14z" />
                </svg>
                Scholar
              </a>
            </div>
          </div>
        </div>
        </div>
        <div className="h-1.5 bg-blue-600" />
      </section>

      <div className="mx-auto max-w-4xl px-6 py-16">

      {/* Award */}
      <section className="mb-20">
        <figure className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${basePath}/images/emnlp-2026-best-paper.jpg`}
            alt="Guy Stephane Waffo Dzuyo and Gael Guibon holding the award certificate at EMNLP 2026 in Budapest"
            width={1280}
            height={1019}
            className="h-auto w-full"
          />
          <figcaption className="p-5">
            <p className="mb-1 font-semibold text-gray-900 dark:text-slate-100">
              &#127942; Best Paper Award, EMNLP 2026 Industry Track (Budapest)
            </p>
            <p className="text-sm text-gray-500 dark:text-slate-400">
              Awarded for{" "}
              <Link href="/forensicbench" className="font-medium text-blue-600 underline dark:text-blue-400">
                ForensicBench
              </Link>
              , our benchmark for agentic LLMs on journal-entry fraud detection.
            </p>
          </figcaption>
        </figure>
      </section>

      {/* Research areas */}
      <section className="mb-20">
        <h2 className="mb-6 text-2xl font-semibold">Research Focus</h2>
        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 card-hover dark:border-slate-800 dark:bg-slate-800/60">
            <h3 className="mb-2 font-semibold text-gray-900 dark:text-slate-100">Time-Series Forecasting</h3>
            <p className="text-sm leading-relaxed text-gray-500 dark:text-slate-400">
              Sequence models and state space architectures for temporal
              prediction and anomaly detection in financial time series.
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 card-hover dark:border-slate-800 dark:bg-slate-800/60">
            <h3 className="mb-2 font-semibold text-gray-900 dark:text-slate-100">Journal Entries Anomaly Detection</h3>
            <p className="text-sm leading-relaxed text-gray-500 dark:text-slate-400">
              Detecting manipulation and irregularities in accounting journal
              entries using ML and LLM-based analysis.
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 card-hover dark:border-slate-800 dark:bg-slate-800/60">
            <h3 className="mb-2 font-semibold text-gray-900 dark:text-slate-100">Fraud Detection</h3>
            <p className="text-sm leading-relaxed text-gray-500 dark:text-slate-400">
              Robust evaluation frameworks for financial statement fraud
              detection using LLMs and multimodal data.
            </p>
          </div>
        </div>
      </section>

      {/* Publications */}
      <section>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Publications</h2>
          <Link
            href="/publications"
            className="text-sm font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            View all &rarr;
          </Link>
        </div>
        <div className="space-y-4">
          {sortedPapers.map((paper) => {
            return (
              <div
                key={paper.id}
                className="card-hover rounded-xl border border-gray-200 bg-white p-5 transition-colors dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="rounded bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
                    {paper.venue}
                  </span>
                  {paper.award && <AwardBadge award={paper.award} />}
                </div>
                <h3 className="mb-1 font-medium">
                  <Link
                    href={`/publications/${paper.id}`}
                    className="text-gray-900 transition-colors hover:text-blue-700 dark:text-slate-100 dark:hover:text-blue-400"
                  >
                    {paper.title}
                  </Link>
                </h3>
                <p className="mb-2 text-sm text-gray-500 dark:text-slate-400">{paper.authors.join(", ")}</p>
                <PaperLinks paper={paper} />
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact Section */}
      <section className="mt-20">
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-8 dark:border-slate-800 dark:bg-slate-800/60">
          <h2 className="mb-2 text-2xl font-semibold text-gray-900 dark:text-slate-100">Get in Touch</h2>
          <p className="mb-6 text-gray-500 dark:text-slate-400">
            Interested in collaborating or have questions about my research? Feel free to reach out.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <h3 className="mb-2 font-medium text-gray-900 dark:text-slate-100">Email</h3>
              <p className="text-sm text-gray-500 dark:text-slate-400">
                <a href="mailto:guywaffo@gmail.com" className="text-blue-600 hover:underline dark:text-blue-400">
                  guywaffo@gmail.com
                </a>
              </p>
            </div>
            <div>
              <h3 className="mb-2 font-medium text-gray-900 dark:text-slate-100">Affiliations</h3>
              <ul className="space-y-1 text-sm text-gray-500 dark:text-slate-400">
                <li>LORIA, CNRS, Universite de Lorraine</li>
                <li>Forvis Mazars</li>
              </ul>
            </div>
            <div>
              <h3 className="mb-2 font-medium text-gray-900 dark:text-slate-100">GitHub</h3>
              <a
                href="https://github.com/Waguy02"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 hover:underline dark:text-blue-400"
              >
                github.com/Waguy02
              </a>
            </div>
            <div>
              <h3 className="mb-2 font-medium text-gray-900 dark:text-slate-100">Scholar</h3>
              <a
                href="https://scholar.google.com/citations?hl=fr&user=j21NBlEAAAAJ"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 hover:underline dark:text-blue-400"
              >
                Google Scholar Profile
              </a>
            </div>
          </div>
        </div>
      </section>
      </div>
    </>
  );
}