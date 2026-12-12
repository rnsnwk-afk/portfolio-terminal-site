'use client'

import { useState } from 'react'
import type { SVGProps } from 'react'
import { MapPin, ArrowUpRight, Copy, Check } from 'lucide-react'
import { profile, socialLinks, type SocialLink } from '@/lib/site-config'
import { AdBanner } from '@/components/site/ad-banner'
import { VisitCounter } from '@/components/site/visit-counter'
import { TelegramIcon, GithubIcon, DiscordIcon, TikTokIcon } from '@/components/site/icons'

type IconComponent = (props: SVGProps<SVGSVGElement>) => React.JSX.Element

const ICONS: Record<string, IconComponent> = {
  telegram: TelegramIcon,
  github: GithubIcon,
  discord: DiscordIcon,
  tiktok: TikTokIcon,
}

export function ProfileTab() {
  return (
    <div>
      <header className="flex flex-col items-center px-4">
        <div className="anim-pop anim-glow h-24 w-24 overflow-hidden rounded-full border-4 border-background/60 bg-secondary shadow-lg sm:h-28 sm:w-28">
          {profile.avatarSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={profile.avatarSrc || '/placeholder.svg'}
              alt={`Аватар ${profile.name}`}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-brand text-brand-foreground" aria-hidden="true">
              <span className="text-3xl font-semibold">{profile.name.charAt(0).toUpperCase()}</span>
            </div>
          )}
        </div>

        <h1 className="anim-stagger mt-4 text-2xl font-semibold tracking-tight text-foreground text-balance" style={{ animationDelay: '90ms' }}>{profile.name}</h1>
        <p className="anim-stagger mt-0.5 text-sm text-brand" style={{ animationDelay: '130ms' }}>{profile.handle}</p>
        <p className="anim-stagger mt-3 max-w-xs text-center text-sm leading-relaxed text-muted-foreground text-pretty" style={{ animationDelay: '170ms' }}>
          {profile.bio}
        </p>

        {profile.location && (
          <p className="anim-stagger mt-3 flex items-center gap-1.5 text-xs text-muted-foreground" style={{ animationDelay: '210ms' }}>
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {profile.location}
          </p>
        )}
      </header>

      <nav aria-label="Мои ссылки" className="mt-8 flex flex-col gap-3">
        {socialLinks.map((link, index) => (
          <div key={link.id} style={{ animationDelay: `${index * 70}ms` }} className="anim-stagger">
            <LinkRow link={link} icon={ICONS[link.id]} />
          </div>
        ))}
      </nav>

      <div className="anim-stagger" style={{ animationDelay: '260ms' }}><AdBanner /></div>

      <footer className="anim-stagger mt-10 flex flex-col items-center gap-2 text-center" style={{ animationDelay: '320ms' }}>
        <VisitCounter />
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </footer>
    </div>
  )
}

function LinkRow({ link, icon: Icon }: { link: SocialLink; icon: IconComponent }) {
  const [copied, setCopied] = useState(false)
  const className =
    'group anim-sheen flex items-center gap-4 rounded-2xl border border-border bg-card/60 px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/50 hover:bg-card'

  const body = (
    <>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-foreground transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
        <Icon className="h-5 w-5" />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="text-sm font-medium leading-tight text-foreground">{link.label}</span>
        <span className="truncate text-xs leading-tight text-muted-foreground">{link.handle}</span>
      </span>
      {link.href ? (
        <ArrowUpRight
          className="ml-auto h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
          aria-hidden="true"
        />
      ) : copied ? (
        <Check className="ml-auto h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
      ) : (
        <Copy
          className="ml-auto h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-brand"
          aria-hidden="true"
        />
      )}
    </>
  )

  if (link.href) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
        {body}
      </a>
    )
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(link.handle)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // буфер обмена недоступен — молча игнорируем
    }
  }

  return (
    <button type="button" onClick={handleCopy} className={className}>
      {body}
    </button>
  )
}
