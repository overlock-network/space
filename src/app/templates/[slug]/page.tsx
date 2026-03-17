import { notFound } from "next/navigation";
import Link from "next/link";
import { Download, Clock, Calendar, CheckCircle2, Copy, Bookmark, Play, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { templates } from "@/data/templates";
import { creators } from "@/data/creators";
import { TemplateCard } from "@/components/template-card";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return templates.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const template = templates.find((t) => t.slug === slug);
  if (!template) return { title: "Template Not Found" };
  return {
    title: `${template.title} - Overlock Space`,
    description: template.shortDescription,
  };
}

export default async function TemplatePage({ params }: PageProps) {
  const { slug } = await params;
  const template = templates.find((t) => t.slug === slug);
  if (!template) notFound();

  const creator = creators.find((c) => c.slug === template.creator);
  const related = template.relatedTemplates
    .map((rs) => templates.find((t) => t.slug === rs))
    .filter(Boolean);

  const diffVariant = template.difficulty === "Beginner" ? "success" : template.difficulty === "Intermediate" ? "warning" : "info";

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/templates" className="hover:text-white transition-colors">Templates</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-gray-300">{template.title}</span>
      </nav>

      {/* Hero */}
      <div className="mb-8">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Badge>{template.category}</Badge>
          <Badge variant={diffVariant as "success" | "warning" | "info"}>{template.difficulty}</Badge>
          <Badge variant="info">{template.deploymentType}</Badge>
          {template.verified && (
            <Badge variant="success" className="flex items-center gap-1">
              <CheckCircle2 className="h-3 w-3" /> Verified
            </Badge>
          )}
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">{template.title}</h1>
        <p className="text-lg text-gray-400 max-w-3xl">{template.shortDescription}</p>
      </div>

      {/* Two column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-10">
          {/* Description */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">About this template</h2>
            <div className="text-gray-300 leading-relaxed whitespace-pre-line">{template.longDescription}</div>
          </section>

          {/* Stack */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">Included stack</h2>
            <div className="flex flex-wrap gap-2">
              {template.stack.map((s) => (
                <Link key={s} href={`/templates?stack=${encodeURIComponent(s)}`}>
                  <Badge variant="secondary" className="text-sm px-3 py-1 hover:bg-gray-700 transition-colors cursor-pointer">{s}</Badge>
                </Link>
              ))}
            </div>
          </section>

          {/* Requirements */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">Requirements</h2>
            <ul className="space-y-2">
              {template.requirements.map((req, i) => (
                <li key={i} className="flex items-start gap-2 text-gray-300">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-violet-500 shrink-0" />
                  {req}
                </li>
              ))}
            </ul>
          </section>

          {/* Steps */}
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">Setup steps</h2>
            <ol className="space-y-3">
              {template.steps.map((step, i) => (
                <li key={i} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-600/20 text-violet-400 text-sm font-medium border border-violet-500/30">
                    {i + 1}
                  </span>
                  <span className="text-gray-300 pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Related */}
          {related.length > 0 && (
            <section>
              <h2 className="text-xl font-semibold text-white mb-4">Related templates</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {related.map((rt) => rt && <TemplateCard key={rt.id} template={rt} />)}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Action panel */}
          <div className="sticky top-24 space-y-5">
            <div className="rounded-xl border border-gray-800/50 bg-gray-900/50 p-5 space-y-3">
              <Button className="w-full" size="lg" asChild>
                <a href={`https://app.overlock.studio/configurations?action=import&oci=${encodeURIComponent(template.ociRegistry)}`} target="_blank" rel="noopener noreferrer">
                  <Play className="h-4 w-4 mr-2" /> Use Template
                </a>
              </Button>
              <Button variant="outline" className="w-full">
                <Copy className="h-4 w-4 mr-2" /> Copy Config
              </Button>
              <Button variant="ghost" className="w-full">
                <Bookmark className="h-4 w-4 mr-2" /> Save
              </Button>
            </div>

            {/* Creator */}
            {creator && (
              <Link href={`/creators/${creator.slug}`} className="block rounded-xl border border-gray-800/50 bg-gray-900/50 p-5 hover:border-violet-500/30 transition-colors">
                <p className="text-xs text-gray-500 mb-2">Created by</p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-violet-600 flex items-center justify-center text-white font-bold text-sm">
                    {creator.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-white font-medium">{creator.name}</span>
                      {creator.verified && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
                    </div>
                    <span className="text-xs text-gray-500">{creator.templateCount} templates</span>
                  </div>
                </div>
              </Link>
            )}

            {/* Stats */}
            <div className="rounded-xl border border-gray-800/50 bg-gray-900/50 p-5 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500 flex items-center gap-1.5"><Download className="h-3.5 w-3.5" /> Downloads</span>
                <span className="text-white">{template.downloads.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500 flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> Setup time</span>
                <span className="text-white">{template.estimatedSetupTime}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500 flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> Updated</span>
                <span className="text-white">{new Date(template.updatedAt).toLocaleDateString()}</span>
              </div>
            </div>

            {/* Tags */}
            <div className="rounded-xl border border-gray-800/50 bg-gray-900/50 p-5">
              <p className="text-xs text-gray-500 mb-2">Tags</p>
              <div className="flex flex-wrap gap-1.5">
                {template.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
