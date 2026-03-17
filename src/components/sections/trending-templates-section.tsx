import Link from "next/link";
import { templates } from "@/data/templates";
import { TemplateCard } from "@/components/template-card";

export function TrendingTemplatesSection() {
  const trending = templates.filter((t) => t.trending).slice(0, 6);

  return (
    <section className="pt-0 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold text-white">
            Trending this week
          </h2>
          <Link
            href="/templates?filter=trending"
            className="text-sm font-medium text-violet-400 hover:text-violet-300 transition-colors"
          >
            View all &rarr;
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trending.map((template) => (
            <TemplateCard key={template.id} template={template} />
          ))}
        </div>
      </div>
    </section>
  );
}
