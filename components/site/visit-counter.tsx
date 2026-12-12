'use client'

import { useEffect, useState } from 'react'
import { Eye } from 'lucide-react'

// Лёгкий счётчик без внешнего сервиса: хранит значение в localStorage.
// Это не общий счётчик сайта, зато не ломается из-за стороннего API.
const LOCAL_FALLBACK_KEY = 'site-visits-fallback'

export function VisitCounter() {
  const [count, setCount] = useState<number | null>(null)
  const [isLocal, setIsLocal] = useState(false)

  useEffect(() => {
    try {
      const prev = Number(window.localStorage.getItem(LOCAL_FALLBACK_KEY) || '0')
      const next = prev + 1
      window.localStorage.setItem(LOCAL_FALLBACK_KEY, String(next))
      setCount(next)
      setIsLocal(true)
    } catch {
      // localStorage недоступен — просто не показываем счётчик
    }
  }, [])

  if (count === null) return null

  return (
    <div
      className="anim-glow flex items-center gap-1.5 text-xs text-muted-foreground"
      title={isLocal ? 'Показан локальный счёт для этого браузера' : 'Просмотры в этом браузере'}
    >
      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
      <span>
        {count.toLocaleString('ru-RU')}
        {isLocal ? ' (локально)' : ''}
      </span>
    </div>
  )
}
