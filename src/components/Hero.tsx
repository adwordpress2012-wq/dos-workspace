import { ArrowRight, Building2, CheckCircle2, Sparkles } from "lucide-react";
import { Brand } from "./Brand";

const navItems = [
  { label: "Products", href: "#products" },
  { label: "Solutions", href: "#solutions" },
  { label: "Pricing", href: "https://www.directiveos.com.au/pricing" },
  { label: "Resources", href: "#how-it-works" },
];

const metrics = [
  "Bookings",
  "Enquiries",
  "Reminders",
  "Workflows",
  "AI assistance",
  "Customer operations",
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_10%,rgba(124,58,237,0.28),transparent_36%),radial-gradient(circle_at_82%_8%,rgba(34,211,238,0.22),transparent_34%)]" />
      <div className="absolute left-1/2 top-32 -z-10 h-px w-[76rem] -translate-x-1/2 bg-gradient-to-r from-transparent via-violet-300/25 to-transparent" />

      <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#030712]/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <Brand />
          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-300 lg:flex">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className="transition hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="#admin-console"
              className="rounded-lg px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/[0.05] hover:text-white"
            >
              Admin Console
            </a>
            <a
              href="https://www.directiveos.com.au/contact"
              className="rounded-lg border border-white/[0.10] px-4 py-2 text-sm font-semibold text-white transition hover:border-violet-300/40 hover:bg-white/[0.05]"
            >
              Contact Sales
            </a>
            <a
              href="https://www.directiveos.com.au/onboarding"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-500 to-cyan-400 px-4 py-2 text-sm font-bold text-slate-950 shadow-[0_0_24px_rgba(139,92,246,0.28)] transition hover:from-violet-400 hover:to-cyan-300"
            >
              Start Trial <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-14 px-6 pb-24 pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-32 lg:pt-24">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-200/15 bg-white/[0.04] px-3 py-2 text-sm font-medium text-violet-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-sm">
            <Sparkles size={16} className="text-cyan-300" aria-hidden="true" />
            Operational software platform for DOS
          </div>
          <h1 className="text-5xl font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Run your business from one{" "}
            <span className="dos-gradient-text">AI-powered workspace.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            DOS Workspace brings bookings, enquiries, reminders, workflows, AI assistance, and customer operations into one connected business platform.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="https://www.directiveos.com.au/onboarding"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-500 to-cyan-400 px-5 text-sm font-bold text-slate-950 shadow-[0_0_28px_rgba(139,92,246,0.24)] transition hover:from-violet-400 hover:to-cyan-300"
            >
              Start Trial <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a
              href="https://www.directiveos.com.au/contact"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-white/[0.12] px-5 text-sm font-bold text-white transition hover:border-violet-300/45 hover:bg-white/[0.06] backdrop-blur-sm"
            >
              Contact Sales
            </a>
            <a
              href="https://www.doshub.com.au"
              className="inline-flex h-12 items-center justify-center rounded-lg px-5 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-300/10"
            >
              See more DOS apps
            </a>
          </div>
        </div>

        <div className="relative min-h-[520px]">
          <div className="absolute inset-0 rounded-[2rem] border border-white/[0.10] bg-white/[0.04] shadow-2xl shadow-violet-950/25 backdrop-blur-xl" />
          <div className="absolute inset-4 rounded-[1.5rem] border border-white/[0.08] bg-slate-950/75 p-5 backdrop-blur-sm">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200">Workspace</p>
                <p className="mt-1 text-lg font-semibold text-white">Operations Command</p>
              </div>
              <Building2 className="text-violet-200" size={24} aria-hidden="true" />
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {metrics.map((metric) => (
                <div key={metric} className="rounded-xl border border-white/[0.08] bg-white/[0.035] p-4 backdrop-blur-sm">
                  <CheckCircle2 className="mb-6 text-cyan-200" size={20} aria-hidden="true" />
                  <p className="text-sm font-semibold text-white">{metric}</p>
                  <div className="mt-3 h-1.5 rounded-full bg-slate-800">
                    <div className="h-full rounded-full bg-gradient-to-r from-violet-400 to-cyan-300" style={{ width: `${58 + metric.length * 2}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-xl border border-cyan-200/[0.14] bg-gradient-to-br from-violet-500/[0.08] to-cyan-400/[0.08] p-5 backdrop-blur-sm">
              <p className="text-sm font-semibold text-cyan-100">Today</p>
              <p className="mt-2 text-3xl font-semibold tracking-tight text-white">24 customer actions routed</p>
              <p className="mt-3 text-sm leading-6 text-slate-300">Micah intake, calendar scheduling, reminder triggers, and follow-up workflows are ready for the day.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
