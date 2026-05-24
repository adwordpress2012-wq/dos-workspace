import { ArrowRight, BellRing, CalendarCheck, MessageCircle, Send, Workflow, UserRoundCheck } from "lucide-react";

const steps = [
  { label: "Customer enquiry", icon: MessageCircle },
  { label: "Micah / SCW captures details", icon: UserRoundCheck },
  { label: "DOS Calendar schedules", icon: CalendarCheck },
  { label: "Workflow triggers", icon: Workflow },
  { label: "Business gets notified", icon: BellRing },
  { label: "Customer followed up", icon: Send },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative border-y border-white/[0.08] bg-white/[0.025] backdrop-blur-sm">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(124,58,237,0.10),transparent_45%)]" />
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-violet-200">How it works</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              One connected operational loop.
            </h2>
          </div>
          <p className="max-w-md text-base leading-7 text-slate-300">
            DOS Workspace turns enquiries into structured actions, then keeps the business and customer moving through the next step.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.label} className="relative">
                <div className="h-full rounded-2xl border border-white/[0.10] bg-slate-950/70 p-5 backdrop-blur-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-slate-500">0{index + 1}</span>
                    <Icon className="text-cyan-200" size={20} aria-hidden="true" />
                  </div>
                  <p className="mt-10 min-h-12 text-sm font-semibold leading-6 text-white">{step.label}</p>
                </div>
                {index < steps.length - 1 ? (
                  <ArrowRight
                    className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-cyan-200/60 lg:block"
                    size={22}
                    aria-hidden="true"
                  />
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
