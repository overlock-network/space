import Link from "next/link";
import { CheckCircle2, FileCode2, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Creator } from "@/data/types";

interface CreatorCardProps {
  creator: Creator;
  className?: string;
}

const avatarColors = [
  "bg-violet-600", "bg-indigo-600", "bg-blue-600", "bg-cyan-600",
  "bg-emerald-600", "bg-amber-600", "bg-rose-600", "bg-fuchsia-600",
];

function getInitials(name: string): string {
  return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
}

function getAvatarColor(id: string): string {
  const index = id.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return avatarColors[index % avatarColors.length];
}

export function CreatorCard({ creator, className }: CreatorCardProps) {
  return (
    <Link href={`/creators/${creator.slug}`} className={cn("group block", className)}>
      <div className="h-full rounded-xl border border-gray-800/50 bg-gray-900/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/30 hover:shadow-lg hover:shadow-violet-500/5">
        <div className="flex items-start gap-3 mb-3">
          <div className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white", getAvatarColor(creator.id))}>
            {getInitials(creator.name)}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h3 className="font-semibold text-white truncate group-hover:text-violet-300 transition-colors">
                {creator.name}
              </h3>
              {creator.verified && <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />}
            </div>
            <p className="text-gray-400 text-sm line-clamp-2 mt-0.5">{creator.shortBio}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-3">
          {creator.specialties.slice(0, 3).map((s) => (
            <Badge key={s} variant="secondary" className="text-xs">{s}</Badge>
          ))}
        </div>

        <div className="flex items-center gap-4 text-xs text-gray-500 pt-3 border-t border-gray-800/50">
          <span className="flex items-center gap-1">
            <FileCode2 className="h-3 w-3" />
            {creator.templateCount} templates
          </span>
          <span className="flex items-center gap-1">
            <Users className="h-3 w-3" />
            {creator.followers.toLocaleString()} followers
          </span>
        </div>
      </div>
    </Link>
  );
}
