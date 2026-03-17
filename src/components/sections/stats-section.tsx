import { Layers, Users, FolderOpen, Rocket } from "lucide-react";

const stats = [
  { label: "Templates", value: "1,200+", icon: Layers },
  { label: "Creators", value: "120+", icon: Users },
  { label: "Categories", value: "40+", icon: FolderOpen },
  { label: "Deployments", value: "10k+", icon: Rocket },
];

export function StatsSection() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-gray-800 bg-gray-900/80 p-6 text-center"
            >
              <stat.icon className="mx-auto mb-3 h-6 w-6 text-violet-400" />
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="mt-1 text-sm text-gray-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
