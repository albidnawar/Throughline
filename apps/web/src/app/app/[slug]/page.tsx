import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ModulePlaceholder } from "@/components/module-placeholder";
import { getModule, modules } from "@/lib/modules";

export function generateStaticParams() {
  return modules.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: PageProps<"/app/[slug]">): Promise<Metadata> {
  const mod = getModule((await params).slug);
  return { title: mod?.name ?? "Not found" };
}

export default async function ModulePage({ params }: PageProps<"/app/[slug]">) {
  const mod = getModule((await params).slug);
  if (!mod) notFound();
  return <ModulePlaceholder module={mod} />;
}
