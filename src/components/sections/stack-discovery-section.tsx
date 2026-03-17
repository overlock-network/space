"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Box,
  Blocks,
  GitBranch,
  Package,
  Landmark,
  Database,
  Zap,
  HardDrive,
  BarChart3,
  Activity,
  Wifi,
  Network,
  Lock,
  FileKey,
  Globe,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { stackItems } from "@/data/stack-items";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  container: Box,
  blocks: Blocks,
  "git-branch": GitBranch,
  package: Package,
  landmark: Landmark,
  database: Database,
  zap: Zap,
  "hard-drive": HardDrive,
  "bar-chart-3": BarChart3,
  activity: Activity,
  wifi: Wifi,
  network: Network,
  box: Box,
  lock: Lock,
  "file-key": FileKey,
  globe: Globe,
};

export function StackDiscoverySection() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white">
          What&apos;s in your stack?
        </h2>
        <p className="mt-3 text-lg text-gray-400">
          Select technologies you use to discover relevant templates.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {stackItems.map((item) => {
            const Icon = iconMap[item.icon] ?? Box;
            const isSelected = selected === item.slug;

            return (
              <Link
                key={item.slug}
                href={`/templates?stack=${item.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  setSelected(isSelected ? null : item.slug);
                }}
                className={cn(
                  "group relative flex items-center gap-3 rounded-xl border bg-gray-900 p-4 transition-all duration-200",
                  isSelected
                    ? "border-violet-500 bg-violet-500/10 shadow-lg shadow-violet-500/10"
                    : "border-gray-800 hover:border-gray-700 hover:shadow-lg hover:shadow-violet-500/5"
                )}
              >
                <Icon
                  className={cn(
                    "h-5 w-5 shrink-0 transition-colors",
                    isSelected ? "text-violet-400" : "text-gray-500 group-hover:text-violet-400"
                  )}
                />
                <div className="min-w-0">
                  <p
                    className={cn(
                      "text-sm font-medium truncate",
                      isSelected ? "text-white" : "text-gray-300"
                    )}
                  >
                    {item.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {item.templateCount} templates
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {selected && (
          <div className="mt-6 text-center">
            <Link
              href={`/templates?stack=${selected}`}
              className="inline-flex items-center gap-1 text-sm font-medium text-violet-400 hover:text-violet-300 transition-colors"
            >
              View {stackItems.find((s) => s.slug === selected)?.name} templates
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
