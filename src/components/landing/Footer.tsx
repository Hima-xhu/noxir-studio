"use client";

import Link from "next/link";
import { Shield } from "lucide-react";

export default function Footer() {
  const footerLinks = {
    Product: [
      { label: "AI Suggestions", href: "#features" },
      { label: "Portfolios", href: "#" },
      { label: "Content Schedule", href: "#" },
      { label: "Collaboration", href: "#" }
    ],
    Resources: [
      { label: "Documentation", href: "#" },
      { label: "Creative Blog", href: "#" },
      { label: "Video Tutorials", href: "#" },
      { label: "FAQ Support", href: "#faq" }
    ],
    Company: [
      { label: "About Us", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Silicon Valley Design", href: "#" },
      { label: "Press Kit", href: "#" }
    ]
  };

  return (
    <footer className="bg-[#07070a] border-t border-[var(--border-color)] py-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-5 gap-8">
        
        {/* Footer Logo & Tagline column */}
        <div className="md:col-span-2 space-y-6">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-nox-purple to-nox-blue flex items-center justify-center shadow-lg shadow-nox-purple/20">
              <span className="text-base font-black text-white tracking-tighter">N</span>
            </div>
            <div>
              <h3 className="text-lg font-black tracking-tight text-white">
                NOXIR <span className="text-xs font-semibold text-[var(--muted-fg)] ml-1">STUDIO</span>
              </h3>
            </div>
          </Link>
          <p className="text-xs text-[var(--muted-fg)] leading-relaxed max-w-sm">
            NOXIR Studio is the premium AI-powered workspace built for digital creators, anime editors, and visual studios who demand top-tier post-production quality.
          </p>

          {/* Social Icons row */}
          <div className="flex items-center gap-4 text-[var(--muted-fg)]">
            <Link href="#" className="hover:text-white transition-colors">
              <span>Twitter</span>
<span>GitHub</span>
<span>YouTube</span>
<span>Instagram</span>
            </Link>
          </div>
        </div>

        {/* Dynamic Link columns */}
        {Object.entries(footerLinks).map(([category, links]) => (
          <div key={category} className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">{category}</h4>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs text-[var(--muted-fg)] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom Copyright bar */}
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/5 relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-[var(--muted-fg)] font-semibold">
        <span>© {new Date().getFullYear()} NOXIR Studio Inc. All rights reserved.</span>
        <div className="flex items-center gap-6">
          <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          <Link href="#" className="hover:text-white transition-colors flex items-center gap-1">
            <Shield className="h-3 w-3" /> Security
          </Link>
        </div>
      </div>
    </footer>
  );
}
