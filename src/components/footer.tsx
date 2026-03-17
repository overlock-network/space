import Link from "next/link";
import Image from "next/image";

const footerSections = [
  {
    title: "Product",
    links: [
      { label: "Templates", href: "/templates" },
      { label: "Categories", href: "/categories/kubernetes" },
      { label: "Stack Discovery", href: "/templates" },
    ],
  },
  {
    title: "Creators",
    links: [
      { label: "All Creators", href: "/creators" },
      { label: "Become a Creator", href: "/creators" },
      { label: "Top Creators", href: "/creators" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "#" },
      { label: "API Reference", href: "#" },
      { label: "Changelog", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-gray-800/50 bg-[#09090b]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          {/* Branding */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-4 lg:mb-0">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/images/overlock_white_alpha.png"
                alt="Overlock Space"
                width={32}
                height={32}
                className="h-8 w-8"
              />
              <span className="text-lg font-bold tracking-tight">
                <span className="text-white">Overlock</span>{" "}
                <span className="text-violet-400">Space</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-gray-500 max-w-xs">
              Browse and deploy ready-made infrastructure templates for Overlock
              Studio.
            </p>
          </div>

          {/* Link Columns */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold text-gray-200">
                {section.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            &copy; 2026 Overlock Space. All rights reserved.
          </p>
          <p className="text-sm text-gray-600">
            Built for the infrastructure community.
          </p>
        </div>
      </div>
    </footer>
  );
}
