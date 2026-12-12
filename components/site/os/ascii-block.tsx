export function AsciiBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="anim-line anim-pop my-2 rounded-lg border border-border/70 bg-background anim-border">
      <div className="flex items-center gap-1.5 border-b border-dashed border-border/60 px-3 py-1.5 font-mono text-[11px] text-muted-foreground">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand/70" />[ {title} ]
      </div>
      <div className="p-3">{children}</div>
    </div>
  )
}
