import Link from "next/link";
import { siteConfig } from "../config";

const navLinks: { href: string; label: string }[] = [
  { href: "/shopify/", label: "Shopify Inventory App" },
  { href: "/pricing/", label: "Pricing" },
  { href: "/stocky-alternative/", label: "Stocky Alternative" },
  { href: "/inventory-planner-alternative/", label: "Inventory Planner Alternative" },
  { href: "/prediko-vs-inventory-planner/", label: "Prediko vs Inventory Planner" },
  { href: "/chinese-new-year-2027-shopify-inventory-checklist/", label: "2027 CNY Guide" },
  { href: "/tools/reorder-calculator/", label: "Reorder Calculator" },
  { href: "/supplier-migration-kit/", label: "Supplier Migration Kit" },
  { href: "/reorder-review/", label: "Reorder Review" },
  { href: "/blog/", label: "Guides" },
  { href: "/support/", label: "Support" },
  { href: "/contact/", label: "Contact" },
  { href: "/newsletter/", label: "Newsletter" },
  { href: "/privacy/", label: "Privacy Policy" },
  { href: "/terms/", label: "Terms of Service" },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-bold text-slate-950 dark:text-white">China Supply Radar</p>
          <p className="mt-2 max-w-sm text-sm text-slate-600 dark:text-slate-400">
            Shopify App and Chrome Extension for inventory risk and China supply planning.
          </p>
        </div>
        <div className="flex max-w-xl flex-wrap gap-4 text-sm font-medium text-slate-600 dark:text-slate-300">
          <a
            href={siteConfig.shopifyAppUrl}
            className="font-semibold text-teal-700 hover:text-teal-900 dark:text-teal-300 dark:hover:text-white"
          >
            Shopify App Store
          </a>
          {navLinks.map(({ href, label }) => (
            <Link key={href} href={href} className="hover:text-slate-950 dark:hover:text-white">
              {label}
            </Link>
          ))}
          <a
            href={`mailto:${siteConfig.supportEmail}`}
            className="hover:text-slate-950 dark:hover:text-white"
          >
            Contact email
          </a>
        </div>
      </div>
    </footer>
  );
}
