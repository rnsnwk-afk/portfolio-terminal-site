import { TerminalOS } from '@/components/site/os/terminal-os'
import { profile } from '@/lib/site-config'

export default function Page() {
  return (
    <main className="relative min-h-dvh w-full overflow-hidden bg-background text-foreground overscroll-none">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        {profile.backgroundSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={profile.backgroundSrc}
            alt=""
            className="anim-float absolute inset-0 h-full w-full object-cover opacity-[0.08] blur-[1px] saturate-0"
          />
        ) : null}
        <div className="anim-float absolute -left-24 top-16 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
        <div className="anim-float-reverse absolute -right-28 bottom-10 h-96 w-96 rounded-full bg-white/5 blur-3xl" />
        <div
          className="anim-scanlines pointer-events-none absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, currentColor 0px, currentColor 1px, transparent 1px, transparent 3px)',
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(93,137,255,0.07),transparent_30%)]" />
      </div>
      <div className="relative z-10">
        <TerminalOS />
      </div>
    </main>
  )
}
