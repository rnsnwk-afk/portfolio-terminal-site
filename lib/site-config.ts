// ────────────────────────────────────────────────────────────
// Все тексты и ссылки сайта собраны здесь, чтобы их было легко менять.
// Чтобы поменять фото и фон: положи файлы в папку public/
// (например public/avatar.jpg и public/background.jpg),
// затем укажи пути ниже в avatarSrc и backgroundSrc.
// ────────────────────────────────────────────────────────────

export const TELEGRAM_USERNAME = 'cunemu'

export const profile = {
  name: 'apfs.exe',
  handle: '@cunemu',
  bio: 'Личный терминал, магазин, игры и чат. Без лишнего шума — только то, что нужно.',
  location: 'Earth',
  avatarSrc: '/avatar.jpg' as string | null,
  backgroundSrc: '/background.jpg' as string | null,
}

export type SocialLink = {
  id: string
  label: string
  handle: string
  /** null — рабочей ссылки нет, при клике юзернейм скопируется в буфер обмена */
  href: string | null
}

export const socialLinks: SocialLink[] = [
  { id: 'telegram', label: 'Telegram', handle: `@${TELEGRAM_USERNAME}`, href: `https://t.me/${TELEGRAM_USERNAME}` },
  { id: 'github', label: 'GitHub', handle: 'github.com/cunemu', href: 'https://github.com/cunemu/' },
  { id: 'tiktok', label: 'TikTok', handle: '@cunemu', href: 'https://www.tiktok.com/@cunemu' },
  // Discord-профиль открывается по числовому ID, поэтому по клику копируем username.
  { id: 'discord', label: 'Discord', handle: 'cunemu', href: null },
]

export type ShopItem = {
  id: string
  title: string
  description: string
  /** Готовый текст, который подставится в сообщение для @cunemu */
  message: string
}

// Каждый пункт магазина открывает ЛС с @cunemu с уже готовым текстом сообщения.
export const shopItems: ShopItem[] = [
  {
    id: 'stars',
    title: 'Telegram Stars',
    description: 'Telegram Stars — обсудим актуальную цену в личке.',
    message: 'Привет! Хочу купить Telegram Stars. Подскажи цену?',
  },
  {
    id: 'premium',
    title: 'Telegram Premium',
    description: 'Telegram Premium — подберём срок и формат.',
    message: 'Привет! Интересует Telegram Premium. Сколько стоит и на какой срок можно оформить?',
  },
  {
    id: 'physical',
    title: 'Товары',
    description: 'Физические товары под заказ — детали уточняем в личке.',
    message: 'Привет! Интересует товар из раздела "Товары" на сайте. Расскажешь подробнее?',
  },
  {
    id: 'website',
    title: 'Заказать сайт',
    description: 'Сайт под ключ — от лендинга до магазина и терминала.',
    message: 'Привет! Хочу заказать сайт. Расскажешь про процесс и цены?',
  },
]

export const shopWarning = 'Сначала лучше уточнить детали в ЛС и договориться о формате.'

export type Friend = {
  name: string
  handle: string
  href: string
}

// Добавь сюда лучших друзей: { name: 'Имя', handle: '@юзернейм', href: 'https://t.me/юзернейм' }
export const bestFriends: Friend[] = [
  { name: 'weaougly', handle: '@weaougly', href: 'https://t.me/weaougly' },
]

export const donateUrl = 'http://t.me/send?start=IVHZY33VaoAx'

export const adBanner = {
  title: 'Место под рекламу',
  subtitle: `Напиши @${TELEGRAM_USERNAME}, чтобы обсудить размещение`,
}
