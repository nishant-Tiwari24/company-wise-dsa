"use client";

import { useEffect, useState } from "react";
import { Check, ClipboardCopy, Copy, Share2 } from "lucide-react";

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/** Square icon button used inside the install box. */
export function CopyIconButton({ text, label = "Copy command" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      aria-label={done ? "Copied" : label}
      onClick={async () => {
        if (await copyText(text)) {
          setDone(true);
          setTimeout(() => setDone(false), 1500);
        }
      }}
      className="grid size-7 shrink-0 place-items-center rounded-md text-fg-muted transition-colors hover:bg-white/[0.07] hover:text-foreground"
    >
      {done ? <Check className="size-3.5 text-primary" /> : <Copy className="size-3.5" />}
    </button>
  );
}

const pill =
  "inline-flex h-8 items-center gap-1.5 rounded-md border border-line-strong bg-white/[0.03] px-3 text-[13px] font-medium text-foreground transition-colors hover:border-white/20 hover:bg-white/[0.07]";

/** "Copy page": copies the skill's raw SKILL.md so it can be pasted into any agent. */
export function CopyPageButton({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className={pill}
      onClick={async () => {
        if (await copyText(text)) {
          setDone(true);
          setTimeout(() => setDone(false), 1500);
        }
      }}
    >
      {done ? <Check className="size-3.5 text-primary" /> : <ClipboardCopy className="size-3.5" />}
      {done ? "Copied" : "Copy page"}
    </button>
  );
}

export function ShareButton({ title }: { title: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className={pill}
      onClick={async () => {
        const url = window.location.href;
        if (navigator.share) {
          try {
            await navigator.share({ title, url });
            return;
          } catch {
            /* fall through to copy */
          }
        }
        if (await copyText(url)) {
          setDone(true);
          setTimeout(() => setDone(false), 1500);
        }
      }}
    >
      {done ? <Check className="size-3.5 text-primary" /> : <Share2 className="size-3.5" />}
      {done ? "Link copied" : "Share"}
    </button>
  );
}

/** Star count: renders the build-time number, then refreshes it from the GitHub API. */
export function StarCount({ repo, initial, className }: { repo?: string; initial: number; className?: string }) {
  const [stars, setStars] = useState(initial);
  useEffect(() => {
    if (!repo) return;
    fetch(`https://api.github.com/repos/nishant-Tiwari24/${repo}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => typeof d?.stargazers_count === "number" && setStars(d.stargazers_count))
      .catch(() => {});
  }, [repo]);
  return (
    <span className={className ?? "ml-0.5 rounded bg-white/[0.08] px-1.5 font-mono text-[11px] tabular-nums text-fg-muted"}>
      {Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(stars)}
    </span>
  );
}

/** Counts up to the total once, for the hero. */
export function CountUp({ to }: { to: number }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 1400);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return <span className="tabular-nums">{n.toLocaleString("en-US")}</span>;
}

/** Highlights the "On this page" entry for the section in view. */
export function Toc({ items }: { items: { id: string; text: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-90px 0px -65% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);
  return (
    <ul className="space-y-px border-l border-line">
      {items.map((i) => (
        <li key={i.id}>
          <a
            href={`#${i.id}`}
            className={`-ml-px block border-l py-1 pl-3 text-[12.5px] leading-snug transition-colors ${
              active === i.id ? "border-primary text-foreground" : "border-transparent text-fg-muted hover:text-foreground"
            }`}
          >
            {i.text}
          </a>
        </li>
      ))}
    </ul>
  );
}
