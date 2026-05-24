import { LockKeyhole, Settings2 } from "lucide-react";

export function AdminConsole() {
  return (
    <section id="admin-console" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.10] bg-white/[0.04] p-8 shadow-2xl shadow-violet-950/20 backdrop-blur-xl sm:p-10 lg:p-14">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_82%_20%,rgba(34,211,238,0.16),transparent_30%),radial-gradient(circle_at_18%_88%,rgba(168,85,247,0.16),transparent_30%)]" />
        <div className="grid gap-10 lg:grid-cols-[1fr_0.72fr] lg:items-center">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-200/[0.18] bg-purple-300/10 px-3 py-2 text-sm font-medium text-purple-100">
              <LockKeyhole size={16} aria-hidden="true" />
              Secure workspace management
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">Admin Console</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
              Manage your DOS tools, workspace settings, modules, and operational systems from one secure place.
            </p>
            <div className="mt-8">
              <span
                aria-disabled="true"
                className="inline-flex h-12 cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.04] px-5 text-sm font-bold text-slate-300"
              >
                <Settings2 size={17} aria-hidden="true" />
                Admin Console
                <span className="ml-1 rounded-full bg-cyan-300/10 px-2 py-0.5 text-xs font-semibold text-cyan-100">
                  Coming soon
                </span>
              </span>
            </div>
          </div>
          <div className="rounded-2xl border border-white/[0.10] bg-slate-950/75 p-5 backdrop-blur-sm">
            {["Workspace settings", "Enabled modules", "Operational systems", "Team access"].map((item) => (
              <div key={item} className="flex items-center justify-between border-b border-white/[0.08] py-4 last:border-b-0">
                <span className="text-sm font-medium text-slate-200">{item}</span>
                <span className="h-2 w-16 rounded-full bg-gradient-to-r from-violet-400 to-cyan-300" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
