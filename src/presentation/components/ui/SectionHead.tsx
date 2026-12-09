export function SectionHead({ title, aside }: { title: string; aside?: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-rule pb-4">
      <h2 className="font-display text-[15px] font-bold tracking-[0.02em]">{title}</h2>
      {aside ? <span className="font-mono text-xs text-mut">{aside}</span> : null}
    </div>
  );
}
