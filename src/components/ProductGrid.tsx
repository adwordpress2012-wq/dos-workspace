import {
  Bot,
  CalendarDays,
  ClipboardList,
  MessageSquareText,
  Network,
  UsersRound,
} from "lucide-react";

const products = [
  {
    name: "DOS Calendar",
    description:
      "Booking engine and scheduling infrastructure for appointments, reminders, recurring jobs, and operational triggers.",
    icon: CalendarDays,
  },
  {
    name: "SCW - Smart Chat Widget",
    description:
      "Website enquiry capture system that helps businesses collect leads, questions, bookings, and customer requests.",
    icon: MessageSquareText,
  },
  {
    name: "SBA / Micah",
    description:
      "Smart Business Assistant for AI receptionist workflows, customer support, booking intake, and operational help.",
    icon: Bot,
  },
  {
    name: "QuoteOS",
    description:
      "Tradie quoting and job workflow system for leads, quotes, bookings, customer follow-ups, and simple operations.",
    icon: ClipboardList,
  },
  {
    name: "Workflows & Reminders",
    description:
      "Automation tools for tasks, reminders, customer follow-ups, notifications, and daily operational discipline.",
    icon: Network,
  },
  {
    name: "Customer Operations",
    description:
      "Central place for customers, leads, jobs, bookings, notes, and business activity.",
    icon: UsersRound,
  },
];

export function ProductGrid() {
  return (
    <section id="products" className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 bg-[radial-gradient(circle_at_20%_0%,rgba(139,92,246,0.12),transparent_55%)]" />
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-200">Product suite</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
          The operating layer behind DOS business tools.
        </h2>
        <p className="mt-5 text-lg leading-8 text-slate-300">
          Modular software for the everyday work that keeps small businesses moving: capture, schedule, remind, quote, notify, and follow up.
        </p>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => {
          const Icon = product.icon;
          return (
            <article
              key={product.name}
              className="group rounded-2xl border border-white/[0.10] bg-white/[0.035] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-sm transition hover:border-violet-300/30 hover:bg-white/[0.055]"
            >
              <div className="mb-8 flex size-12 items-center justify-center rounded-xl border border-violet-200/20 bg-gradient-to-br from-violet-500/15 to-cyan-400/10 text-cyan-100 transition group-hover:shadow-[0_0_28px_rgba(139,92,246,0.18)]">
                <Icon size={23} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-white">{product.name}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-300">{product.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
