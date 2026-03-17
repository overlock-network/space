import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="relative overflow-hidden py-24">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[700px] rounded-full bg-violet-600/20 blur-[120px]" />
        <div className="absolute left-1/3 bottom-0 h-[250px] w-[350px] rounded-full bg-indigo-500/15 blur-[100px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="mx-auto max-w-3xl text-3xl font-bold text-white sm:text-4xl">
          Simple enough to launch. Flexible enough to build on.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-gray-400">
          Join thousands of engineers using Overlock Space templates to ship
          infrastructure faster.
        </p>

        <div className="mt-10 flex items-center justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/templates">
              Browse Templates
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/creators">Become a Creator</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
