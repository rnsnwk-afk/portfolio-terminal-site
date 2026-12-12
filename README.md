<div align="center">

# Portfolio Terminal

**Сайт-портфолио в стиле интерактивного терминала (Next.js)**

![Next.js](https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white)
![License: MIT](https://img.shields.io/badge/license-MIT-green)

</div>

## О проекте

Личный сайт-портфолио `apfs.exe` (`@cunemu`), оформленный как интерактивный терминал.

**Сайт:** [cunemu.vercel.app](https://cunemu.vercel.app/) · **GitHub:** [github.com/cunemu](https://github.com/cunemu/)

## Возможности

- Профиль и ссылки на Telegram, GitHub, TikTok и Discord.
- Раздел магазина с готовыми сообщениями для связи в Telegram.
- Мини-игры: «Змейка», 2048 и крестики-нолики.
- Интерактивный терминал с командами и окнами разделов.
- AI-чат через Gemini API.
- Адаптация интерфейса для мобильных устройств и компьютеров.

## Технологии

- Next.js 16 и React 19
- TypeScript
- Tailwind CSS 4
- Vercel Analytics

## Локальный запуск

Нужны Node.js 20.9 или новее и pnpm 10.

```bash
git clone https://github.com/cunemu/cunemu-site.git
cd cunemu-site
corepack enable
pnpm install
cp .env.example .env.local
pnpm dev
```

Откройте `http://localhost:3000`. Ключ Gemini нужен только для работы AI-чата. Добавьте его в `.env.local`:

```dotenv
GEMINI_API_KEY=ваш_ключ_gemini
```

Сборка production-версии:

```bash
pnpm exec next build --webpack
```

## Настройка

- Профиль, контакты, ссылки и тексты магазина находятся в `lib/site-config.ts`.
- Аватар и фон находятся в `public/avatar.jpg` и `public/background.jpg`.
- Серверный обработчик AI-чата находится в `app/api/chat/route.ts`.
- `.env.local`, токены Vercel и другие локальные секреты исключены из Git.

Для деплоя на Vercel задайте `GEMINI_API_KEY` в переменных окружения проекта. `vercel.json` содержит команду установки и сборки.

## Структура

| Путь | Назначение |
| --- | --- |
| `app/` | Страницы, стили и API чата |
| `components/site/` | Терминал, профиль, магазин и игры |
| `lib/site-config.ts` | Данные профиля и социальные ссылки |
| `public/` | Аватар, фон и иконки |

## Лицензия

`LICENSE` разрешает просматривать и изучать проект для личной некоммерческой справки и использовать общие идеи для самостоятельной реализации. Лицензия не разрешает копировать или изменять код, включать его в другие проекты, распространять или использовать коммерчески без письменного согласия автора. Это пользовательская ограничительная лицензия, а не стандартная open-source лицензия.

По [условиям GitHub](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) публичный репозиторий можно просматривать и форкать на платформе. Лицензия ограничивает использование кода за пределами прав, необходимых для работы GitHub.

---

<p align="center">Автор: <b>severom</b> · нужен похожий бот? Пишите в Telegram <a href="https://t.me/cunemu"><b>@cunemu</b></a></p>
