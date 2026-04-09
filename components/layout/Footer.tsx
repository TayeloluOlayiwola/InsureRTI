import Link from "next/link";
import { NAV_LINKS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-bg-primary">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-brand-red flex-shrink-0" aria-hidden="true" />
              <span className="font-mono font-bold text-[15px] text-text-primary">InsureRTI</span>
            </div>
            <p className="text-text-secondary text-[15px] leading-relaxed max-w-xs">
              The technology infrastructure for the insurance industry in Africa.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.15em] text-text-muted mb-5">
              Navigation
            </p>
            <nav className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-text-secondary text-[15px] hover:text-white transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.15em] text-text-muted mb-5">
              Contact
            </p>
            <div className="space-y-3">
              <p className="text-text-secondary text-[15px]">
                <span className="font-mono text-[12px] text-text-muted block mb-1">Email</span>
                hello@insurerti.com
              </p>
              <p className="text-text-secondary text-[15px]">
                <span className="font-mono text-[12px] text-text-muted block mb-1">Location</span>
                Lagos, Nigeria · Africa
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono text-[12px] text-text-muted">
            © 2025 InsureRTI. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="font-mono text-[12px] text-text-muted hover:text-text-secondary transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="font-mono text-[12px] text-text-muted hover:text-text-secondary transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
