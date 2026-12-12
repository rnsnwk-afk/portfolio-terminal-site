import { Megaphone } from 'lucide-react'
import { adBanner, TELEGRAM_USERNAME } from '@/lib/site-config'
import { telegramDmLink } from '@/lib/telegram'

// Заглушка под рекламный баннер. Ссылка ведёт в ЛС — по сути это
// готовое место для продажи рекламы на сайте. Замени на настоящий
// баннер/партнёрку, когда будет что размещать.
export function AdBanner() {
  return (
    <a
      href={telegramDmLink(TELEGRAM_USERNAME, 'Привет! Хочу разместить рекламу у тебя на сайте.')}
      target="_blank"
      rel="noopener noreferrer"
      className="group anim-sheen mt-6 flex items-center gap-3 rounded-2xl border border-dashed border-border/60 bg-card/40 px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/50 hover:bg-card/60"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-secondary text-muted-foreground group-hover:text-brand">
        <Megaphone className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="flex flex-col text-left">
        <span className="text-xs font-medium text-foreground">{adBanner.title}</span>
        <span className="text-[11px] text-muted-foreground">{adBanner.subtitle}</span>
      </span>
    </a>
  )
}
