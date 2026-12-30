import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { demoCompany } from "@throughline/db/demo";
import { ModulePlaceholder } from "@/components/module-placeholder";
import { getModule, modules } from "@/lib/modules";

export function generateStaticParams() {
  return modules.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: PageProps<"/demo/[slug]">): Promise<Metadata> {
  const mod = getModule((await params).slug);
  return { title: mod ? `${mod.name} (demo)` : "Not found" };
}

export default async function DemoModulePage({ params }: PageProps<"/demo/[slug]">) {
  const mod = getModule((await params).slug);
  if (!mod) notFound();
  return <ModulePlaceholder module={mod} storySteps={demoCompany.story.filter((s) => s.phase === mod.phase)} />;
}
