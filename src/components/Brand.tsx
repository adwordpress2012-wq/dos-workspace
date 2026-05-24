export function Brand() {
  return (
    <a href="#top" className="flex items-center gap-3" aria-label="DOS Workspace home">
      <span className="grid size-10 place-items-center rounded-lg border border-cyan-300/30 bg-cyan-300/10 text-sm font-bold text-cyan-100 shadow-[0_0_28px_rgba(34,211,238,0.22)]">
        DOS
      </span>
      <span className="text-lg tracking-tight text-white">
        <span className="font-bold">DOS</span>{" "}
        <span className="font-light text-slate-200">Workspace</span>
      </span>
    </a>
  );
}
