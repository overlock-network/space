"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  ArrowRight,
  X,
  ChevronLeft,
  ChevronRight,
  Download,
  Clock,
  CheckCircle2,
  Box,
  Blocks,
  Brain,
  Code,
  Server,
  Cloud,
  GitBranch,
  Activity,
  Shield,
  Database,
  Radio,
  Network,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { templates } from "@/data/templates";
import { categories } from "@/data/categories";
import type { LucideIcon } from "lucide-react";
import type { Template } from "@/data/types";

const iconMap: Record<string, LucideIcon> = {
  container: Box,
  blocks: Blocks,
  brain: Brain,
  code: Code,
  server: Server,
  cloud: Cloud,
  "git-branch": GitBranch,
  activity: Activity,
  shield: Shield,
  database: Database,
  "radio-tower": Radio,
  network: Network,
};

function getDifficultyVariant(difficulty: string) {
  switch (difficulty) {
    case "Beginner":
      return "success" as const;
    case "Intermediate":
      return "warning" as const;
    case "Advanced":
      return "info" as const;
    default:
      return "secondary" as const;
  }
}

const featured = templates.filter((t) => t.featured);

export function HeroSection() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [spotlightIndex, setSpotlightIndex] = useState(0);

  const spotlight = featured[spotlightIndex];

  const toggleTag = (name: string) => {
    setSelectedTags((prev) =>
      prev.includes(name) ? prev.filter((t) => t !== name) : [...prev, name]
    );
  };

  const removeTag = (name: string) => {
    setSelectedTags((prev) => prev.filter((t) => t !== name));
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (selectedTags.length) params.set("category", selectedTags.join(","));
    router.push(`/templates${params.toString() ? `?${params}` : ""}`);
  };

  const prevSpotlight = () =>
    setSpotlightIndex((i) => (i === 0 ? featured.length - 1 : i - 1));
  const nextSpotlight = () =>
    setSpotlightIndex((i) => (i === featured.length - 1 ? 0 : i + 1));

  return (
    <section className="relative">
      {/* Subtle background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-violet-600/10 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-6">
        {/* Compact title + search */}
        <div className="text-center mb-6">
          <p className="text-sm text-violet-400 font-medium mt-17 mb-2 tracking-wide uppercase">
            Infrastructure Template Marketplace
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-10">
            Find your next{" "}
            <span className="gradient-text">infrastructure space</span>
          </h1>

          {/* Search bar with chips */}
          <form
            onSubmit={handleSearchSubmit}
            className="mx-auto max-w-2xl"
          >
            <div className="flex items-center flex-wrap gap-2 min-h-[52px] rounded-xl border border-gray-700 bg-gray-900/80 px-4 py-2 focus-within:ring-2 focus-within:ring-violet-500 focus-within:border-violet-500 transition-all duration-200">
              <Search className="h-5 w-5 text-gray-500 shrink-0" />
              {selectedTags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 rounded-full border border-violet-500/30 bg-violet-500/15 px-2.5 py-0.5 text-sm text-violet-300"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    className="hover:text-white transition-colors"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
              <input
                type="text"
                placeholder={selectedTags.length ? "Add more..." : "Search templates, stacks, categories..."}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 min-w-[120px] bg-transparent text-base text-gray-100 placeholder:text-gray-500 focus:outline-none"
              />
              <Button
                type="submit"
                size="sm"
                className="shrink-0"
              >
                Search
                <ArrowRight className="h-3.5 w-3.5 ml-1" />
              </Button>
            </div>
          </form>
        </div>

        {/* Category chips */}
        <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-none mb-10 sm:mb-14 justify-center flex-wrap">
          {categories.filter((cat) => ["AI Agents", "Cloud", "Observability", "Security", "Edge Computing", "Networking"].includes(cat.name)).map((cat) => {
            const Icon = iconMap[cat.icon] ?? Box;
            const isActive = selectedTags.includes(cat.name);
            return (
              <button
                key={cat.id}
                onClick={() => toggleTag(cat.name)}
                className={cn(
                  "flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm transition-all duration-200",
                  isActive
                    ? "border-violet-500/50 bg-violet-500/15 text-white"
                    : "border-gray-800 bg-gray-900 text-gray-400 hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-white"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Featured spotlight carousel */}
        <div className="mb-10">
          <SpotlightCard
            template={spotlight}
            index={spotlightIndex}
            total={featured.length}
            onPrev={prevSpotlight}
            onNext={nextSpotlight}
            onSelect={setSpotlightIndex}
          />
        </div>
      </div>
    </section>
  );
}

/* ─── Spotlight carousel card ─── */

function SpotlightCard({
  template,
  index,
  total,
  onPrev,
  onNext,
  onSelect,
}: {
  template: Template;
  index: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  onSelect: (i: number) => void;
}) {
  return (
    <div className="relative rounded-2xl border border-gray-800/50 bg-gradient-to-br from-gray-900 via-gray-900/95 to-violet-950/20 overflow-hidden">
      {/* Navigation arrows */}
      <button
        onClick={onPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-gray-900/90 border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-600 transition-all"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={onNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-gray-900/90 border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-600 transition-all"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="p-6 pl-16 pr-16 sm:p-8 sm:pl-18 sm:pr-18 lg:p-10 lg:pl-20 lg:pr-20">
        <div className="grid lg:grid-cols-2 gap-6 items-center">
          {/* Left: Content */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Badge>{template.category}</Badge>
              <Badge variant={getDifficultyVariant(template.difficulty)}>
                {template.difficulty}
              </Badge>
              <Badge variant="info">{template.deploymentType}</Badge>
              {template.verified && (
                <Badge variant="success" className="flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" />
                  Verified
                </Badge>
              )}
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              {template.title}
            </h3>
            <p className="text-gray-400 leading-relaxed mb-4 line-clamp-3">
              {template.longDescription.split("\n")[0]}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-5">
              {template.stack.map((s) => (
                <Badge key={s} variant="secondary" className="text-xs">
                  {s}
                </Badge>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <Button asChild>
                <Link href={`/templates/${template.slug}`}>
                  View Template <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </Button>
              <div className="flex items-center gap-3 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <Download className="h-3.5 w-3.5" />
                  {template.downloads.toLocaleString()}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {template.estimatedSetupTime}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Visual placeholder */}
          <div className="hidden lg:block">
            <div className="aspect-[4/3] rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-800/20 border border-gray-800/50 flex flex-col items-center justify-center p-6">
              <div className="grid grid-cols-2 gap-3 w-full max-w-xs">
                {template.stack.slice(0, 4).map((s, i) => (
                  <div
                    key={s}
                    className={cn(
                      "rounded-lg border border-gray-700/50 bg-gray-900/60 p-3 text-center",
                      i === 0 && "border-violet-500/30 bg-violet-500/5"
                    )}
                  >
                    <div className="text-xs text-gray-500 mb-1">
                      {i === 0 ? "Primary" : `Stack ${i + 1}`}
                    </div>
                    <div className="text-sm font-medium text-gray-200">
                      {s}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 text-xs text-gray-600">
                {template.requirements.length} requirements &middot;{" "}
                {template.steps.length} setup steps
              </div>
            </div>
          </div>
        </div>

        {/* Pagination dots */}
        <div className="flex items-center justify-center gap-1.5 mt-6 pt-5 border-t border-gray-800/50">
          {Array.from({ length: total }).map((_, i) => (
            <button
              key={i}
              onClick={() => onSelect(i)}
              className={cn(
                "h-2 rounded-full transition-all duration-200",
                i === index
                  ? "w-6 bg-violet-500"
                  : "w-2 bg-gray-700 hover:bg-gray-600"
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
