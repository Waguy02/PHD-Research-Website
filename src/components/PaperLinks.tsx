import Link from "next/link";
import type { Paper } from "@/lib/data";

const base =
  "relative z-10 inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors";

export default function PaperLinks({ paper }: { paper: Paper }) {
  return (
    <div className="flex flex-wrap gap-2">
      {paper.projectPage && (
        <Link href={paper.projectPage} className={`${base} border-blue-700 bg-blue-700 text-white hover:bg-blue-800`}>
          Project page &rarr;
        </Link>
      )}
      {paper.links.map((link) => (
        <a
          key={link.label}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`${base} border-blue-300 bg-blue-50 text-blue-700 hover:bg-blue-100 dark:border-blue-700 dark:bg-blue-900/40 dark:text-blue-300 dark:hover:bg-blue-900/70`}
        >
          {link.label} &#8599;
        </a>
      ))}
    </div>
  );
}
