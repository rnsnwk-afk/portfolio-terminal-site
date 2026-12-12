import { Sparkles, Users, Coins } from 'lucide-react'
import { profile, bestFriends, donateUrl } from '@/lib/site-config'
import { GithubIcon } from '@/components/site/icons'

export function InfoTab() {
  return (
    <div className="flex flex-col gap-6">
      <section className="anim-stagger">
        <h2 className="mb-2 flex items-center gap-1.5 text-sm font-medium text-foreground">
          <Sparkles className="h-4 w-4 text-brand" aria-hidden="true" />
          Обо мне
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{profile.bio}</p>
      </section>

      <section className="anim-stagger">
        <h2 className="mb-2 flex items-center gap-1.5 text-sm font-medium text-foreground">
          <GithubIcon className="h-4 w-4 text-brand" aria-hidden="true" />
          Мои работы
        </h2>
        <a
          href="https://github.com/cunemu/"
          target="_blank"
          rel="noopener noreferrer"
          className="anim-sheen flex items-center justify-between rounded-xl border border-border bg-card/60 px-3.5 py-2.5 text-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/50 hover:bg-card"
        >
          <span className="text-foreground">Мои проекты на GitHub</span>
          <span className="text-xs text-muted-foreground">github.com/cunemu</span>
        </a>
      </section>

      <section className="anim-stagger">
        <h2 className="mb-2 flex items-center gap-1.5 text-sm font-medium text-foreground">
          <Users className="h-4 w-4 text-brand" aria-hidden="true" />
          Бест френды
        </h2>
        {bestFriends.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Здесь появятся лучшие друзья — добавь их в список{' '}
            <code className="rounded bg-secondary px-1 py-0.5 text-xs">bestFriends</code> в lib/site-config.ts.
          </p>
        ) : (
          <div className="flex flex-col gap-2">
            {bestFriends.map((friend) => (
              <a
                key={friend.handle}
                href={friend.href}
                target="_blank"
                rel="noopener noreferrer"
                className="anim-sheen flex items-center justify-between rounded-xl border border-border bg-card/60 px-3.5 py-2.5 text-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/50 hover:bg-card"
              >
                <span className="text-foreground">{friend.name}</span>
                <span className="text-xs text-muted-foreground">{friend.handle}</span>
              </a>
            ))}
          </div>
        )}
      </section>

      <section className="anim-stagger">
        <h2 className="mb-2 flex items-center gap-1.5 text-sm font-medium text-foreground">
          <Coins className="h-4 w-4 text-brand" aria-hidden="true" />
          Донат
        </h2>
        <a
          href={donateUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="anim-sheen flex items-center justify-between rounded-2xl border border-border bg-card/60 px-4 py-3.5 text-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/50 hover:bg-card"
        >
          <span className="text-foreground">Задонатить в крипте</span>
          <span className="text-xs text-brand">через @send</span>
        </a>
      </section>
    </div>
  )
}
