import { BriefcaseBusiness, Building, Home, ShoppingBag, Stethoscope } from "lucide-react";

const solutions = [
  {
    name: "Tradies",
    description: "Capture leads, quote jobs, schedule site visits, and follow up without losing the thread.",
    icon: BriefcaseBusiness,
  },
  {
    name: "Restaurants",
    description: "Handle booking requests, customer questions, reminders, and daily service workflows.",
    icon: Building,
  },
  {
    name: "Real Estate",
    description: "Coordinate enquiries, appointments, property tasks, notes, and customer follow-ups.",
    icon: Home,
  },
  {
    name: "Retail Shops",
    description: "Keep customer requests, reminders, messages, and store operations in one place.",
    icon: ShoppingBag,
  },
  {
    name: "Clinics / Service Businesses",
    description: "Support intake, bookings, reminders, customer notes, and recurring operational tasks.",
    icon: Stethoscope,
  },
];

export function Solutions() {
  return (
    <section id="solutions" className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 bg-[radial-gradient(circle_at_80%_0%,rgba(34,211,238,0.10),transparent_55%)]" />
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-200">Solutions</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
          Built for service-heavy local operations.
        </h2>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {solutions.map((solution) => {
          const Icon = solution.icon;
          return (
            <article key={solution.name} className="rounded-2xl border border-white/[0.10] bg-white/[0.035] p-5 backdrop-blur-sm transition hover:border-violet-300/25 hover:bg-white/[0.05]">
              <Icon className="text-violet-200" size={22} aria-hidden="true" />
              <h3 className="mt-8 text-base font-semibold text-white">{solution.name}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{solution.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
