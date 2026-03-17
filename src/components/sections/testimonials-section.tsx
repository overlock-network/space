import { testimonials } from "@/data/testimonials";

export function TestimonialsSection() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white">
          Trusted by platform teams
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="relative rounded-xl border border-gray-800 bg-gray-900 p-6"
            >
              {/* Decorative quote mark */}
              <span
                aria-hidden="true"
                className="absolute -top-2 left-4 text-5xl leading-none text-violet-500/20"
              >
                &ldquo;
              </span>

              <blockquote className="relative text-sm leading-relaxed text-gray-300">
                {testimonial.quote}
              </blockquote>

              <div className="mt-4 border-t border-gray-800 pt-4">
                <p className="text-sm font-medium text-white">
                  {testimonial.author}
                </p>
                <p className="text-xs text-gray-400">
                  {testimonial.role}, {testimonial.company}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
