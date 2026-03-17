import { Testimonial } from "./types";

export const testimonials: Testimonial[] = [
  {
    id: "test-01",
    quote:
      "We cut our platform setup time from two weeks to under an hour by starting with Overlock Space templates instead of building from scratch.",
    author: "Nadia Rossi",
    role: "Head of Platform Engineering",
    company: "Streamline Health",
  },
  {
    id: "test-02",
    quote:
      "The observability templates saved us from months of trial and error configuring Prometheus and Grafana for our multi-cluster environment.",
    author: "Kevin Tran",
    role: "Senior SRE",
    company: "Finova Systems",
  },
  {
    id: "test-03",
    quote:
      "Our team went from zero Kubernetes experience to a production-ready GitOps workflow in a single sprint, thanks to the GitOps Starter Space.",
    author: "Laura Chen",
    role: "Engineering Manager",
    company: "Relay Logistics",
  },
  {
    id: "test-04",
    quote:
      "Overlock Space templates are what Helm charts should have been: opinionated, well-documented, and ready for production from day one.",
    author: "Marcus Holm",
    role: "Staff Infrastructure Engineer",
    company: "Arctiq Cloud",
  },
  {
    id: "test-05",
    quote:
      "We replaced three separate SaaS tools with self-hosted alternatives using Overlock Space templates and saved over $4,000 a month.",
    author: "Diana Osei",
    role: "VP of Engineering",
    company: "Catalyst Commerce",
  },
  {
    id: "test-06",
    quote:
      "The security templates gave us a compliance-ready Vault and cert-manager setup that passed our SOC 2 audit without modifications.",
    author: "Pavel Novak",
    role: "Security Engineer",
    company: "TrustGrid",
  },
];
