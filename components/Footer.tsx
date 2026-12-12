"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Mail, Phone } from "lucide-react";

const services = [
  { href: "/services/law-firm-seo", label: "Law Firm SEO" },
  { href: "/services/ecommerce-seo", label: "Ecommerce SEO" },
  { href: "/services/local-seo", label: "Local SEO" },
  { href: "/services/technical-seo", label: "Technical SEO" },
  { href: "/services", label: "All services" },
];

const explore = [
  { href: "/pricing", label: "Pricing" },
  { href: "/case-studies", label: "Case studies" },
  { href: "/locations", label: "Locations" },
  { href: "/industries", label: "Industries" },
  { href: "/about", label: "About SearchPrex" },
  { href: "/faq", label: "FAQs" },
];

const resources = [
  { href: "/resources/news", label: "SEO news & updates" },
  { href: "/resources/learning-hub", label: "SEO learning guides" },
  { href: "/resources/solution", label: "Free SEO tools" },
  { href: "/resources/solution/serp-checker", label: "SERP Checker" },
  { href: "/resources/technical-seo-checklist", label: "Technical SEO checklist" },
  { href: "/resources/gsc-regex-library", label: "Search Console regex library" },
  { href: "/resources", label: "All resources" },
];

const legal = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/refund", label: "Refund policy" },
];

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/searchprex/" },
  { label: "YouTube", href: "https://www.youtube.com/@SearchPrex" },
  { label: "Medium", href: "https://medium.com/@mubasharshahzad726" },
  { label: "Upwork", href: "https://www.upwork.com/freelancers/~01400266ea842005be" },
];

function FooterLinks({
  label,
  links,
}: {
  label: string;
  links: { href: string; label: string }[];
}) {
  return (
    <nav aria-label={`Footer ${label.toLowerCase()}`}>
      <h2 className="mb-4 text-sm font-semibold text-white">{label}</h2>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-white/70 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();

  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="bg-neutral-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <section
          aria-labelledby="footer-audit-heading"
          className="mb-12 flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <div className="max-w-2xl">
            <h2 id="footer-audit-heading" className="text-xl font-bold text-white sm:text-2xl">
              Start with a free SEO audit
            </h2>
            <p className="mt-2 text-sm leading-6 text-white/70">
              Get a founder-reviewed assessment of your website within 24 hours. No cost and no pressure.
            </p>
          </div>
          <Link
            href="/free-audit"
          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg bg-white px-5 py-3 text-sm font-semibold text-neutral-950 transition-colors hover:bg-emerald-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300 sm:mr-40"
          >
            Request my free audit <span aria-hidden="true" className="ml-2">→</span>
          </Link>
        </section>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div>
            <Link href="/" className="inline-flex" aria-label="SearchPrex home">
              <Logo size="md" variant="light" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/70">
              Founder-led SEO for U.S. law firms, local businesses and online stores.
            </p>
            <address className="mt-5 space-y-3 not-italic">
              <a
                href="mailto:contact@searchprex.com"
                className="flex items-center gap-3 text-sm text-white/70 transition-colors hover:text-white"
              >
                <Mail aria-hidden="true" className="h-4 w-4 shrink-0" />
                contact@searchprex.com
              </a>
              <a
                href="tel:+923059158010"
                className="flex items-center gap-3 text-sm text-white/70 transition-colors hover:text-white"
              >
                <Phone aria-hidden="true" className="h-4 w-4 shrink-0" />
                +92 305 9158010
              </a>
            </address>
            <p className="mt-4 text-xs leading-5 text-white/50">
              Based in Pakistan, serving U.S. businesses on U.S. business hours.
            </p>
          </div>

          <FooterLinks label="Services" links={services} />
          <FooterLinks label="Explore" links={explore} />
          <FooterLinks label="Resources" links={resources} />
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-white/10 pt-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© {currentYear} SearchPrex. All rights reserved.</p>
          <nav aria-label="Legal links" className="flex flex-wrap gap-x-5 gap-y-2">
            {legal.map((link) => (
              <Link key={link.href} href={link.href} className="transition-colors hover:text-white">
                {link.label}
              </Link>
            ))}
          </nav>
          <nav aria-label="Social media" className="flex flex-wrap gap-x-4 gap-y-2">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                {social.label}
              </a>
            ))}
            <a
              href="https://static.semrush.com/academy/certificates/e45cf0b323/mubashar-shahzad_25.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              Semrush Certified
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
