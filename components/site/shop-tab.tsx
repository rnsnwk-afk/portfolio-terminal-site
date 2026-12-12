import { ArrowUpRight, AlertTriangle } from 'lucide-react'
import { shopItems, shopWarning, TELEGRAM_USERNAME } from '@/lib/site-config'
import { telegramDmLink } from '@/lib/telegram'

export function ShopTab() {
  return (
    <div>
      <div className="anim-pop mb-5 flex items-start gap-2 rounded-2xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <p>{shopWarning}</p>
      </div>

      <div className="flex flex-col gap-3">
        {shopItems.map((item, index) => (
          <a
            key={item.id}
            href={telegramDmLink(TELEGRAM_USERNAME, item.message)}
            style={{ animationDelay: `${index * 65}ms` }}
            target="_blank"
            rel="noopener noreferrer"
            className="group anim-sheen flex items-start justify-between gap-3 rounded-2xl border border-border bg-card/60 px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/50 hover:bg-card"
          >
            <span className="flex flex-col">
              <span className="text-sm font-medium text-foreground">{item.title}</span>
              <span className="mt-0.5 text-xs text-muted-foreground">{item.description}</span>
            </span>
            <ArrowUpRight
              className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
              aria-hidden="true"
            />
          </a>
        ))}
      </div>
    </div>
  )
}
