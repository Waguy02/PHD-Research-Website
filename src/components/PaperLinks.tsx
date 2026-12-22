import Link from "next/link";
import type { Paper } from "@/lib/data";

const linkClass =
  "relative z-10 text-sm font-medium text-blue-700 underline underline-offset-4 hover:text-blue-500 dark:text-blue-300 dark:hover:text-blue-200";

export default function PaperLinks({ paper }: { paper: Paper }) {
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2">
      {paper.projectPage && (
        <Link href={paper.projectPage} className={linkClass}>
          Project page &rarr;
        </Link>
      )}
      {paper.links.map((link) => (
        <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {link.label} &#8599;
        </a>
      ))}
    </div>
  );
}
