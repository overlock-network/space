import Link from "next/link";
import { Download, CheckCircle2, Clock, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Template } from "@/data/types";

interface TemplateCardProps {
  template: Template;
  className?: string;
}

export function TemplateCard({ template, className }: TemplateCardProps) {
  return (
    <Link href={`/templates/${template.slug}`} className={cn("group block", className)}>
      <div className="h-full rounded-xl border border-gray-800/50 bg-gray-900/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/30 hover:shadow-lg hover:shadow-violet-500/5">
        {/* Top badges */}
        <div className="flex items-center gap-2 mb-3">
          <Badge variant="default">{template.category}</Badge>
          <Badge variant={getDifficultyVariant(template.difficulty)}>{template.difficulty}</Badge>
          {template.verified && (
            <CheckCircle2 className="h-4 w-4 text-emerald-400 ml-auto" />
          )}
        </div>

        {/* Title */}
        <h3 className="font-semibold text-white text-lg mb-1.5 group-hover:text-violet-300 transition-colors">
          {template.title}
        </h3>

        {/* Description */}
        <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">
          {template.shortDescription}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {template.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-800/50">
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <User className="h-3 w-3" />
            <span>{template.creator}</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Download className="h-3 w-3" />
              {template.downloads.toLocaleString()}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {template.estimatedSetupTime}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

function getDifficultyVariant(difficulty: string) {
  switch (difficulty) {
    case "Beginner": return "success" as const;
    case "Intermediate": return "warning" as const;
    case "Advanced": return "info" as const;
    default: return "secondary" as const;
  }
}
