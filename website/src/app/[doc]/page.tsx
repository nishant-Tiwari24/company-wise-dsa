import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSite } from "@/lib/repos";
import { GuidePage } from "@/components/doc-view";

export const dynamicParams = false;

export function generateStaticParams() {
  return getSite().docs.filter((d) => d.slug).map((d) => ({ doc: d.slug }));
}

type P = { params: Promise<{ doc: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { doc: slug } = await params;
  const d = getSite().docs.find((x) => x.slug === slug);
  return d ? { title: d.title, description: `${d.title}. Part of ${getSite().title}: ${getSite().tagline}`, alternates: { canonical: `${d.slug}/` } } : {};
}

export default async function Page({ params }: P) {
  const { doc: slug } = await params;
  const doc = getSite().docs.find((d) => d.slug === slug);
  if (!doc) notFound();
  return <GuidePage doc={doc} />;
}
