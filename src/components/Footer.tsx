import { Brand } from "./Brand";

const footerLinks = [
  { label: "Directive OS", href: "https://www.directiveos.com.au" },
  { label: "DOS Hub", href: "https://www.doshub.com.au" },
  { label: "Contact Sales", href: "https://www.directiveos.com.au/contact" },
  { label: "Pricing", href: "https://www.directiveos.com.au/pricing" },
  { label: "Privacy", href: "https://www.directiveos.com.au/privacy" },
  { label: "Terms", href: "https://www.directiveos.com.au/terms" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08]">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <Brand size="footer" />
          <p className="mt-5 text-sm text-slate-400">
            © 2026 DOS - Directive Operating Systems Pty Ltd. All rights reserved.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-slate-300">
          {footerLinks.map((link) => (
            <a key={link.label} href={link.href} className="transition hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
