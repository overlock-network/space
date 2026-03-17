import { Category } from "./types";

export const categories: Category[] = [
  {
    id: "cat-01",
    slug: "kubernetes",
    name: "Kubernetes",
    description:
      "Production-grade container orchestration templates for deploying, scaling, and managing workloads across clusters of any size.",
    icon: "container",
    templateCount: 172,
  },
  {
    id: "cat-02",
    slug: "crossplane",
    name: "Crossplane",
    description:
      "Infrastructure-as-code templates powered by Crossplane, enabling cloud resource provisioning through Kubernetes-native APIs.",
    icon: "blocks",
    templateCount: 98,
  },
  {
    id: "cat-03",
    slug: "ai-agents",
    name: "AI Agents",
    description:
      "Deploy and orchestrate AI agent runtimes on infrastructure you control, with GPU scheduling and model serving built in.",
    icon: "brain",
    templateCount: 64,
  },
  {
    id: "cat-04",
    slug: "dev-environments",
    name: "Dev Environments",
    description:
      "Reproducible development environments that spin up in seconds, pre-configured with the tools and services your team needs.",
    icon: "code",
    templateCount: 145,
  },
  {
    id: "cat-05",
    slug: "self-hosted-apps",
    name: "Self-Hosted Apps",
    description:
      "Run popular open-source applications on your own infrastructure with one-click deployment templates and automated updates.",
    icon: "server",
    templateCount: 180,
  },
  {
    id: "cat-06",
    slug: "cloud",
    name: "Cloud",
    description:
      "Multi-cloud provisioning templates that abstract away provider differences and give you consistent infrastructure across AWS, GCP, and Azure.",
    icon: "cloud",
    templateCount: 136,
  },
  {
    id: "cat-07",
    slug: "gitops",
    name: "GitOps",
    description:
      "Declarative infrastructure workflows driven by Git, ensuring your cluster state always matches your repository definitions.",
    icon: "git-branch",
    templateCount: 88,
  },
  {
    id: "cat-08",
    slug: "observability",
    name: "Observability",
    description:
      "Full-stack monitoring, logging, and tracing pipelines that give you deep visibility into application and infrastructure health.",
    icon: "activity",
    templateCount: 112,
  },
  {
    id: "cat-09",
    slug: "security",
    name: "Security",
    description:
      "Hardened infrastructure templates with built-in secret management, network policies, RBAC, and compliance scanning.",
    icon: "shield",
    templateCount: 76,
  },
  {
    id: "cat-10",
    slug: "data-services",
    name: "Data Services",
    description:
      "Managed database clusters, caching layers, and object storage setups optimized for reliability and performance at scale.",
    icon: "database",
    templateCount: 104,
  },
  {
    id: "cat-11",
    slug: "edge-computing",
    name: "Edge Computing",
    description:
      "Lightweight infrastructure templates designed for edge nodes, IoT gateways, and distributed computing at the network periphery.",
    icon: "radio-tower",
    templateCount: 42,
  },
  {
    id: "cat-12",
    slug: "networking",
    name: "Networking",
    description:
      "Advanced networking configurations including service meshes, ingress controllers, DNS management, and secure tunneling solutions.",
    icon: "network",
    templateCount: 68,
  },
];
