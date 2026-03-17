import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { categories } from "@/data/categories";
import { templates } from "@/data/templates";
import { TemplateCard } from "@/components/template-card";
import { Badge } from "@/components/ui/badge";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) return { title: "Category Not Found" };
  return {
    title: `${category.name} Templates - Overlock Space`,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const categoryTemplates = templates.filter(
    (t) => t.category.toLowerCase() === category.name.toLowerCase()
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/templates" className="hover:text-white transition-colors">Templates</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-gray-300">{category.name}</span>
      </nav>

      {/* Header */}
      <div className="mb-10">
        <Badge className="mb-3">{category.templateCount} templates</Badge>
        <h1 className="text-4xl font-bold text-white mb-3">{category.name}</h1>
        <p className="text-lg text-gray-400 max-w-2xl">{category.description}</p>
      </div>

      {/* All categories links */}
      <div className="flex flex-wrap gap-2 mb-10">
        {categories.map((c) => (
          <Link key={c.slug} href={`/categories/${c.slug}`}>
            <Badge
              variant={c.slug === slug ? "default" : "secondary"}
              className="cursor-pointer hover:bg-gray-700 transition-colors"
            >
              {c.name}
            </Badge>
          </Link>
        ))}
      </div>

      {/* Templates */}
      {categoryTemplates.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {categoryTemplates.map((t) => (
            <TemplateCard key={t.id} template={t} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <h3 className="text-xl font-semibold text-white mb-2">No templates yet</h3>
          <p className="text-gray-400">Be the first to contribute a {category.name} template.</p>
        </div>
      )}
    </div>
  );
}
