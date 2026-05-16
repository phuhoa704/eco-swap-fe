import Link from "next/link";

const footerLinks = [
  { href: "#", label: "Community Guidelines" },
  { href: "#", label: "Sustainability Impact" },
  { href: "#", label: "Help Center" },
  { href: "#", label: "Terms of Service" },
  { href: "#", label: "Privacy Policy" },
] as const;

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-outline-variant bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="font-display font-bold text-lg text-primary">
            EcoSwap
          </span>
          <p className="text-xs text-on-surface-variant mt-0.5">
            © 2024 EcoSwap. All rights reserved.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-2">
          {footerLinks.map(({ href, label }) => (
            <Link
              key={label}
              href={href}
              className="text-xs text-on-surface-variant hover:text-primary transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
