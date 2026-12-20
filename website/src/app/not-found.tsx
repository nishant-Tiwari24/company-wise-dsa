import Link from "next/link";
import { Shell, btn } from "@/components/shell";

export default function NotFound() {
  return (
    <Shell>
      <div className="flex min-h-[60vh] flex-col items-start justify-center px-5 py-16 md:px-10">
        <p className="font-mono text-[12px] text-faint">404</p>
        <h1 className="mt-3 text-[clamp(1.75rem,1.2rem+1.6vw,2.5rem)] font-semibold tracking-[-0.035em]">This page doesn&apos;t exist</h1>
        <p className="mt-3 max-w-[52ch] text-[15px] text-fg-muted">It may have moved when the repo was updated. Everything is still one click away from the overview.</p>
        <Link href="/" className={`${btn.base} ${btn.primary} mt-6`}>Back to the overview</Link>
      </div>
    </Shell>
  );
}
