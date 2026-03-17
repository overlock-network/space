import { creators } from "@/data/creators";
import { CreatorCard } from "@/components/creator-card";
import { Badge } from "@/components/ui/badge";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Template Creators - Overlock Space",
  description: "Meet the engineers and teams building reusable infrastructure templates for Overlock Space.",
};

export default function CreatorsPage() {
  const verifiedCount = creators.filter((c) => c.verified).length;
  const totalTemplates = creators.reduce((sum, c) => sum + c.templateCount, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-white mb-3">Template Creators</h1>
        <p className="text-lg text-gray-400 max-w-2xl">
          Meet the engineers and teams building reusable infrastructure templates for the community.
        </p>
        <div className="flex flex-wrap gap-3 mt-4">
          <Badge variant="secondary">{creators.length} creators</Badge>
          <Badge variant="success">{verifiedCount} verified</Badge>
          <Badge variant="info">{totalTemplates} templates published</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {creators.map((creator) => (
          <CreatorCard key={creator.id} creator={creator} />
        ))}
      </div>
    </div>
  );
}
