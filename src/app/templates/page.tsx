"use client";

import { useState, useMemo, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TemplateCard } from "@/components/template-card";
import { templates } from "@/data/templates";
import { categories } from "@/data/categories";
import { stackItems } from "@/data/stack-items";
import { filterTemplates, sortTemplates, type SortOption } from "@/lib/template-utils";

function TemplatesContent() {
  const searchParams = useSearchParams();
  const initialStack = searchParams.get("stack") || "";
  const initialCategory = searchParams.get("category") || "";
  const initialFilter = searchParams.get("filter") || "";
  const initialSearch = searchParams.get("search") || "";

  const [search, setSearch] = useState(initialSearch);
  const [category, setCategory] = useState(initialCategory);
  const [stack, setStack] = useState(initialStack);
  const [difficulty, setDifficulty] = useState("");
  const [deploymentType, setDeploymentType] = useState("");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sort, setSort] = useState<SortOption>(initialFilter === "featured" ? "trending" : "trending");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = filterTemplates(templates, {
      search,
      category,
      stack,
      difficulty,
      deploymentType,
      verifiedOnly,
    });
    if (initialFilter === "featured") {
      result = result.filter((t) => t.featured);
    }
    return sortTemplates(result, sort);
  }, [search, category, stack, difficulty, deploymentType, verifiedOnly, sort, initialFilter]);

  const hasActiveFilters = category || stack || difficulty || deploymentType || verifiedOnly;

  const clearFilters = useCallback(() => {
    setCategory("");
    setStack("");
    setDifficulty("");
    setDeploymentType("");
    setVerifiedOnly(false);
    setSearch("");
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Template Directory</h1>
        <p className="text-gray-400 text-lg">
          {filtered.length} template{filtered.length !== 1 ? "s" : ""} available
        </p>
      </div>

      {/* Category chips */}
      <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-none mb-6 flex-wrap">
        <button
          onClick={() => setCategory("")}
          className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm transition-all duration-200 ${
            !category
              ? "border-violet-500/50 bg-violet-500/15 text-white"
              : "border-gray-800 bg-gray-900 text-gray-400 hover:border-gray-700 hover:text-gray-300"
          }`}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c.slug}
            onClick={() => setCategory(category === c.name ? "" : c.name)}
            className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm transition-all duration-200 ${
              category === c.name
                ? "border-violet-500/50 bg-violet-500/15 text-white"
                : "border-gray-800 bg-gray-900 text-gray-400 hover:border-gray-700 hover:text-gray-300"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {/* Search and filter controls */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
          <Input
            placeholder="Search templates..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={showFilters ? "default" : "outline"}
            onClick={() => setShowFilters(!showFilters)}
            className="shrink-0"
          >
            <SlidersHorizontal className="h-4 w-4 mr-1.5" />
            Filters
            {hasActiveFilters && (
              <span className="ml-1.5 h-5 w-5 rounded-full bg-violet-500 text-xs flex items-center justify-center">!</span>
            )}
          </Button>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="h-10 rounded-lg border border-gray-700 bg-gray-800/50 px-3 text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-violet-500"
          >
            <option value="trending">Trending</option>
            <option value="newest">Newest</option>
            <option value="most-used">Most Used</option>
            <option value="fastest-setup">Fastest Setup</option>
          </select>
        </div>
      </div>

      {/* Filter panel */}
      {showFilters && (
        <div className="mb-6 p-4 rounded-xl border border-gray-800/50 bg-gray-900/50">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            <div>
              <label className="block text-xs text-gray-500 mb-1.5">Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full h-9 rounded-lg border border-gray-700 bg-gray-800/50 px-2 text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-violet-500">
                <option value="">All</option>
                {categories.map((c) => <option key={c.slug} value={c.name}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1.5">Stack</label>
              <select value={stack} onChange={(e) => setStack(e.target.value)} className="w-full h-9 rounded-lg border border-gray-700 bg-gray-800/50 px-2 text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-violet-500">
                <option value="">All</option>
                {stackItems.map((s) => <option key={s.slug} value={s.name}>{s.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1.5">Difficulty</label>
              <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className="w-full h-9 rounded-lg border border-gray-700 bg-gray-800/50 px-2 text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-violet-500">
                <option value="">All</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1.5">Deployment</label>
              <select value={deploymentType} onChange={(e) => setDeploymentType(e.target.value)} className="w-full h-9 rounded-lg border border-gray-700 bg-gray-800/50 px-2 text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-violet-500">
                <option value="">All</option>
                <option value="Local">Local</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Cloud">Cloud</option>
              </select>
            </div>
            <div className="flex items-end">
              <label className="flex items-center gap-2 cursor-pointer h-9">
                <input type="checkbox" checked={verifiedOnly} onChange={(e) => setVerifiedOnly(e.target.checked)} className="rounded border-gray-700 bg-gray-800 text-violet-600 focus:ring-violet-500" />
                <span className="text-sm text-gray-300">Verified only</span>
              </label>
            </div>
          </div>
          {hasActiveFilters && (
            <div className="mt-3 pt-3 border-t border-gray-800/50 flex items-center gap-2 flex-wrap">
              <span className="text-xs text-gray-500">Active:</span>
              {category && <Badge variant="default" className="text-xs">{category} <button onClick={() => setCategory("")} className="ml-1"><X className="h-3 w-3" /></button></Badge>}
              {stack && <Badge variant="default" className="text-xs">{stack} <button onClick={() => setStack("")} className="ml-1"><X className="h-3 w-3" /></button></Badge>}
              {difficulty && <Badge variant="default" className="text-xs">{difficulty} <button onClick={() => setDifficulty("")} className="ml-1"><X className="h-3 w-3" /></button></Badge>}
              {deploymentType && <Badge variant="default" className="text-xs">{deploymentType} <button onClick={() => setDeploymentType("")} className="ml-1"><X className="h-3 w-3" /></button></Badge>}
              <Button variant="ghost" size="sm" onClick={clearFilters} className="ml-auto text-xs">Clear all</Button>
            </div>
          )}
        </div>
      )}

      {/* Results */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((template) => (
            <TemplateCard key={template.id} template={template} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <h3 className="text-xl font-semibold text-white mb-2">No templates found</h3>
          <p className="text-gray-400 mb-6">Try adjusting your search or filter criteria</p>
          <Button variant="outline" onClick={clearFilters}>Clear all filters</Button>
        </div>
      )}
    </div>
  );
}

export default function TemplatesPage() {
  return (
    <Suspense fallback={<TemplatesPageSkeleton />}>
      <TemplatesContent />
    </Suspense>
  );
}

function TemplatesPageSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="h-10 w-64 bg-gray-800 rounded-lg animate-pulse mb-2" />
      <div className="h-6 w-40 bg-gray-800 rounded-lg animate-pulse mb-8" />
      <div className="h-10 bg-gray-800 rounded-lg animate-pulse mb-6" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-64 bg-gray-800/50 rounded-xl animate-pulse" />
        ))}
      </div>
    </div>
  );
}
