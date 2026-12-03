const sources = ["Recruitment", "HR platforms", "Training records", "Operational schedules"];

export function ConnectedPerspective() {
  return (
    <div
      className="relative mt-14 grid items-center gap-4 overflow-hidden rounded-2xl border border-slate-200 bg-platinum p-5 sm:p-7 md:grid-cols-[1fr_auto_1fr]"
      data-story="connection"
    >
      <div className="grid grid-cols-2 gap-2.5">
        {sources.map((source, index) => (
          <div
            key={source}
            className="rounded-lg border border-slate-200 bg-white px-3 py-4 text-center text-xs font-semibold text-slate-600"
            data-connection-source
          >
            <span className="mx-auto mb-2 block size-1.5 rounded-full bg-slate-300" />
            {source}
            <span className="mt-1 block text-[0.55rem] font-normal text-slate-600">Separate record 0{index + 1}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-center gap-3 py-2 md:flex-col" aria-hidden="true">
        <span className="h-px w-10 bg-teal md:h-10 md:w-px" data-connection-link />
        <span
          className="flex size-12 items-center justify-center rounded-full bg-teal font-heading text-xs font-extrabold text-navy-deep shadow-[0_0_0_8px_rgba(13,148,136,.1)]"
          data-connection-core
        >
          DX
        </span>
        <span className="h-px w-10 bg-teal md:h-10 md:w-px" data-connection-link />
      </div>
      <div className="rounded-xl bg-navy p-6 text-white sm:p-7" data-connection-output>
        <p className="text-[0.62rem] font-bold tracking-[0.13em] text-mint uppercase">DXPRESS Intelligence</p>
        <h3 className="mt-3 font-heading text-2xl font-semibold tracking-[-0.035em]">One connected perspective.</h3>
        <p className="mt-3 text-sm leading-7 text-slate-300">Workforce readiness, operational consequences and management assurance considered together.</p>
      </div>
    </div>
  );
}
