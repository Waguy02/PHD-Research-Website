export default function AwardBadge({ award }: { award: string }) {
  return (
    <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
      &#127942; {award}
    </span>
  );
}
