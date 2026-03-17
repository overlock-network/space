import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, CheckCircle2, Github, Twitter, Globe, FileCode2, Users, Rocket, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { creators } from "@/data/creators";
import { templates } from "@/data/templates";
import { TemplateCard } from "@/components/template-card";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return creators.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const creator = creators.find((c) => c.slug === slug);
  if (!creator) return { title: "Creator Not Found" };
  return {
    title: `${creator.name} - Overlock Space Creator`,
    description: creator.shortBio,
  };
}

const avatarColors = [
  "bg-violet-600", "bg-indigo-600", "bg-blue-600", "bg-cyan-600",
  "bg-emerald-600", "bg-amber-600", "bg-rose-600", "bg-fuchsia-600",
];

function getAvatarColor(id: string): string {
  const index = id.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return avatarColors[index % avatarColors.length];
}

export default async function CreatorPage({ params }: PageProps) {
  const { slug } = await params;
  const creator = creators.find((c) => c.slug === slug);
  if (!creator) notFound();

  const creatorTemplates = templates.filter((t) => t.creator === creator.slug);
  const initials = creator.name.split(" ").map((n) => n[0]).join("").toUpperCase();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/creators" className="hover:text-white transition-colors">Creators</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-gray-300">{creator.name}</span>
      </nav>

      {/* Profile header */}
      <div className="rounded-xl border border-gray-800/50 bg-gray-900/50 p-6 sm:p-8 mb-10">
        <div className="flex flex-col sm:flex-row gap-6">
          <div className={`h-20 w-20 shrink-0 rounded-2xl flex items-center justify-center text-2xl font-bold text-white ${getAvatarColor(creator.id)}`}>
            {initials}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h1 className="text-3xl font-bold text-white">{creator.name}</h1>
              {creator.verified && (
                <Badge variant="success" className="flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" /> Verified
                </Badge>
              )}
            </div>
            <p className="text-gray-300 leading-relaxed mb-4">{creator.bio}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {creator.specialties.map((s) => (
                <Badge key={s} variant="secondary">{s}</Badge>
              ))}
            </div>
            <div className="flex items-center gap-3">
              {creator.links.github && (
                <Button variant="ghost" size="icon" asChild>
                  <a href={creator.links.github} target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4" />
                  </a>
                </Button>
              )}
              {creator.links.twitter && (
                <Button variant="ghost" size="icon" asChild>
                  <a href={creator.links.twitter} target="_blank" rel="noopener noreferrer">
                    <Twitter className="h-4 w-4" />
                  </a>
                </Button>
              )}
              {creator.links.website && (
                <Button variant="ghost" size="icon" asChild>
                  <a href={creator.links.website} target="_blank" rel="noopener noreferrer">
                    <Globe className="h-4 w-4" />
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-800/50">
          <div>
            <div className="flex items-center gap-1.5 text-gray-500 text-sm mb-1">
              <FileCode2 className="h-3.5 w-3.5" /> Templates
            </div>
            <p className="text-2xl font-bold text-white">{creator.templateCount}</p>
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-gray-500 text-sm mb-1">
              <Users className="h-3.5 w-3.5" /> Followers
            </div>
            <p className="text-2xl font-bold text-white">{creator.followers.toLocaleString()}</p>
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-gray-500 text-sm mb-1">
              <Rocket className="h-3.5 w-3.5" /> Deployments
            </div>
            <p className="text-2xl font-bold text-white">{creator.totalDeployments.toLocaleString()}</p>
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-gray-500 text-sm mb-1">
              <Calendar className="h-3.5 w-3.5" /> Joined
            </div>
            <p className="text-2xl font-bold text-white">{new Date(creator.joinedAt).toLocaleDateString("en-US", { month: "short", year: "numeric" })}</p>
          </div>
        </div>
      </div>

      {/* Published templates */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-6">
          Published Templates
          <span className="text-gray-500 text-lg font-normal ml-2">({creatorTemplates.length})</span>
        </h2>
        {creatorTemplates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {creatorTemplates.map((t) => (
              <TemplateCard key={t.id} template={t} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 rounded-xl border border-gray-800/50 bg-gray-900/30">
            <p className="text-gray-400">This creator hasn&apos;t published any templates yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
