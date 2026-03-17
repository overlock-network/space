import Link from "next/link";
import { BadgeCheck } from "lucide-react";
import { creators } from "@/data/creators";
import { cn } from "@/lib/utils";

const colors = [
  "bg-violet-600",
  "bg-indigo-600",
  "bg-emerald-600",
  "bg-amber-600",
  "bg-rose-600",
  "bg-cyan-600",
  "bg-fuchsia-600",
  "bg-blue-600",
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

export function CreatorsSection() {
  const topCreators = creators.slice(0, 8);

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white">Top creators</h2>
        <p className="mt-3 text-lg text-gray-400">
          Recognized contributors building the infrastructure template
          ecosystem
        </p>

        <div className="mt-8 grid gap-4 grid-cols-2 md:grid-cols-4">
          {topCreators.map((creator, i) => (
            <Link
              key={creator.id}
              href={`/creators/${creator.slug}`}
              className="group rounded-xl border border-gray-800 bg-gray-900 p-5 transition-all duration-200 hover:border-gray-700 hover:shadow-lg hover:shadow-violet-500/5"
            >
              {/* Avatar */}
              <div
                className={cn(
                  "mx-auto flex h-14 w-14 items-center justify-center rounded-full text-lg font-bold text-white",
                  colors[i % colors.length]
                )}
              >
                {getInitials(creator.name)}
              </div>

              {/* Name + verified */}
              <div className="mt-4 flex items-center justify-center gap-1.5">
                <p className="text-sm font-semibold text-white truncate">
                  {creator.name}
                </p>
                {creator.verified && (
                  <BadgeCheck className="h-4 w-4 shrink-0 text-violet-400" />
                )}
              </div>

              {/* Short bio */}
              <p className="mt-1 text-center text-xs text-gray-400 line-clamp-2">
                {creator.shortBio}
              </p>

              {/* Template count */}
              <p className="mt-3 text-center text-xs text-gray-500">
                {creator.templateCount} templates
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
