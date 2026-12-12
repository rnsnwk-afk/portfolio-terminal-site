import type { ComponentType } from 'react'
import { ProfileTab } from '@/components/site/profile-tab'
import { ShopTab } from '@/components/site/shop-tab'
import { GamesTab } from '@/components/site/games/games-tab'
import { InfoTab } from '@/components/site/info-tab'

export type AppId = 'profile' | 'shop' | 'games' | 'info'

export const APPS: Record<AppId, { title: string; width: number; Component: ComponentType }> = {
  profile: { title: 'whoami', width: 380, Component: ProfileTab },
  shop: { title: 'shop.exe', width: 380, Component: ShopTab },
  games: { title: 'games.exe', width: 420, Component: GamesTab },
  info: { title: 'info.txt', width: 360, Component: InfoTab },
}

// команда/слово → какое приложение открыть
export const APP_ALIASES: Record<string, AppId> = {
  profile: 'profile',
  about: 'profile',
  whoami: 'profile',
  bio: 'profile',
  shop: 'shop',
  магазин: 'shop',
  buy: 'shop',
  games: 'games',
  игры: 'games',
  game: 'games',
  info: 'info',
  инфо: 'info',
  friends: 'info',
  friend: 'info',
  donate: 'info',
}
