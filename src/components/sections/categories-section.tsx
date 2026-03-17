"use client";

import Link from "next/link";
import {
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
import { cn } from "@/lib/utils";
import { categories } from "@/data/categories";
import type { LucideIcon } from "lucide-react";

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

export function CategoriesSection() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white">Browse by category</h2>

        <div className="mt-8 flex gap-3 overflow-x-auto pb-4 scrollbar-none">
          {categories.map((category) => {
            const Icon = iconMap[category.icon] ?? Box;
            return (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-full border border-gray-800 bg-gray-900 px-4 py-2 text-sm text-gray-300",
                  "transition-all duration-200 hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-white"
                )}
              >
                <Icon className="h-4 w-4 text-violet-400" />
                {category.name}
                <span className="text-xs text-gray-500">
                  {category.templateCount}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
