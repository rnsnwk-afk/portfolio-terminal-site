<p align="center">
  <a id="top"></a>
  <picture>
    <source media="(max-width: 576px) and (prefers-color-scheme: light)" srcset="docs/readme/compact-light.svg">
    <source media="(max-width: 576px)" srcset="docs/readme/compact.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/readme/cover-light.svg">
    <img src="docs/readme/cover.svg" alt="Portfolio Terminal — Интерактивное портфолио" width="100%">
  </picture>
</p>

<p align="center">
  <a href="#start"><img src="docs/readme/start-mint.svg" alt="Запуск" width="112"></a> &nbsp;
  <a href="https://github.com/rnsnwk-afk/portfolio-terminal-site/archive/refs/heads/main.zip"><img src="docs/readme/zip.svg" alt="Скачать ZIP" width="147"></a> &nbsp;
  <a href="https://rnsnwk-afk.github.io/portfolio-terminal-site/"><img src="docs/showcase/site.svg" alt="Обзор" width="115"></a>
</p>

<p align="center"><strong>Сайт-портфолио в стиле интерактивного терминала (Next.js)</strong></p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white" alt="Next.js">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-View_and_Reference-lightgrey" alt="View and Reference License"></a>
</p>

<p align="center">
  <a href="#stats">Статистика</a> · <a href="https://github.com/rnsnwk-afk/portfolio-terminal-site/discussions">Обсуждения</a> · <a href="https://github.com/rnsnwk-afk/portfolio-terminal-site/releases">Релизы</a>
</p>

<p align="center">
  <a href="https://rnsnwk-afk.github.io/portfolio-terminal-site/#flow"><picture><source media="(prefers-color-scheme: light)" srcset="docs/showcase/demo-light.svg"><img src="docs/showcase/demo.svg" alt="Терминал → Команда → Результат" width="100%"></picture></a>
</p>

## <a><img src="docs/readme/terminal.svg" width="35" alt="" align="absmiddle"></a>О проекте

Личный сайт-портфолио `apfs.exe` (`@cunemu`), оформленный как интерактивный терминал.

**Сайт:** [cunemu.vercel.app](https://cunemu.vercel.app/) · **GitHub:** [github.com/cunemu](https://github.com/cunemu/)

## <a><img src="docs/readme/star.svg" width="35" alt="" align="absmiddle"></a>Возможности

- Профиль и ссылки на Telegram, GitHub, TikTok и Discord.
- Раздел магазина с готовыми сообщениями для связи в Telegram.
- Мини-игры: «Змейка», 2048 и крестики-нолики.
- Интерактивный терминал с командами и окнами разделов.
- AI-чат через Gemini API.
- Адаптация интерфейса для мобильных устройств и компьютеров.

## <a><img src="docs/readme/plug.svg" width="35" alt="" align="absmiddle"></a>Технологии

- Next.js 16 и React 19
- TypeScript
- Tailwind CSS 4
- Vercel Analytics

<a id="start"></a>

## <a><img src="docs/readme/terminal.svg" width="35" alt="" align="absmiddle"></a>Локальный запуск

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

## <a><img src="docs/readme/gear.svg" width="35" alt="" align="absmiddle"></a>Настройка

- Профиль, контакты, ссылки и тексты магазина находятся в `lib/site-config.ts`.
- Аватар и фон находятся в `public/avatar.jpg` и `public/background.jpg`.
- Серверный обработчик AI-чата находится в `app/api/chat/route.ts`.
- `.env.local`, токены Vercel и другие локальные секреты исключены из Git.

Для деплоя на Vercel задайте `GEMINI_API_KEY` в переменных окружения проекта. `vercel.json` содержит команду установки и сборки.

## <a><img src="docs/readme/folder.svg" width="35" alt="" align="absmiddle"></a>Структура

| Путь | Назначение |
| --- | --- |
| `app/` | Страницы, стили и API чата |
| `components/site/` | Терминал, профиль, магазин и игры |
| `lib/site-config.ts` | Данные профиля и социальные ссылки |
| `public/` | Аватар, фон и иконки |

## <a><img src="docs/readme/scroll.svg" width="35" alt="" align="absmiddle"></a>Лицензия

`LICENSE` разрешает просматривать и изучать проект для личной некоммерческой справки и использовать общие идеи для самостоятельной реализации. Лицензия не разрешает копировать или изменять код, включать его в другие проекты, распространять или использовать коммерчески без письменного согласия автора. Это пользовательская ограничительная лицензия, а не стандартная open-source лицензия.

По [условиям GitHub](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) публичный репозиторий можно просматривать и форкать на платформе. Лицензия ограничивает использование кода за пределами прав, необходимых для работы GitHub.

---

<p align="center">
  <a href="https://t.me/cunemu"><img src="docs/readme/dm-mint.svg" alt="Написать в Telegram" width="222"></a>
</p>

<p align="center">
  <img src="docs/showcase/line.svg" alt="" width="100%">
</p>

<a id="stats"></a>

<details>
<summary><strong>Статистика проекта · языки, коммиты и календарь</strong></summary>

<p align="center">
  <a href="https://github.com/rnsnwk-afk/portfolio-terminal-site/stargazers"><img src="https://img.shields.io/github/stars/rnsnwk-afk/portfolio-terminal-site?style=flat&amp;label=%D0%B7%D0%B2%D1%91%D0%B7%D0%B4%D1%8B&amp;labelColor=202E3D&amp;color=62edbc" alt="Звёзды GitHub"></a>
  <a href="https://github.com/rnsnwk-afk/portfolio-terminal-site/forks"><img src="https://img.shields.io/github/forks/rnsnwk-afk/portfolio-terminal-site?style=flat&amp;label=%D1%84%D0%BE%D1%80%D0%BA%D0%B8&amp;labelColor=202E3D&amp;color=62edbc" alt="Форки GitHub"></a>
  <a href="https://github.com/rnsnwk-afk/portfolio-terminal-site/commits/main/"><img src="https://img.shields.io/github/last-commit/rnsnwk-afk/portfolio-terminal-site/main?style=flat&amp;label=%D0%BA%D0%BE%D0%BC%D0%BC%D0%B8%D1%82&amp;labelColor=202E3D&amp;color=62edbc" alt="Последнее изменение в main"></a>
  <a href="https://github.com/rnsnwk-afk/portfolio-terminal-site/tree/main"><img src="https://img.shields.io/github/repo-size/rnsnwk-afk/portfolio-terminal-site?style=flat&amp;label=%D1%80%D0%B0%D0%B7%D0%BC%D0%B5%D1%80&amp;labelColor=202E3D&amp;color=62edbc" alt="Размер репозитория"></a>
  <a href="https://github.com/rnsnwk-afk/portfolio-terminal-site/releases"><img src="https://img.shields.io/github/downloads/rnsnwk-afk/portfolio-terminal-site/total?style=flat&amp;label=%D0%B7%D0%B0%D0%B3%D1%80%D1%83%D0%B7%D0%BA%D0%B8&amp;labelColor=202E3D&amp;color=62edbc" alt="Загрузки вложений релизов"></a>
  <a href="https://github.com/rnsnwk-afk/portfolio-terminal-site/actions"><img src="https://github.com/rnsnwk-afk/portfolio-terminal-site/actions/workflows/pages/pages-build-deployment/badge.svg" alt="Публикация сайта"></a>
</p>

<p align="center">
  <a href="https://rnsnwk-afk.github.io/portfolio-terminal-site/#stats"><picture><source media="(prefers-color-scheme: light)" srcset="docs/showcase/chart-light.svg"><img src="docs/showcase/chart.svg" alt="6 коммитов в main. Языки проекта — TypeScript, CSS, JavaScript" width="100%"></picture></a>
</p>

<p align="center">
  <a href="https://rnsnwk-afk.github.io/portfolio-terminal-site/#stats"><picture><source media="(prefers-color-scheme: light)" srcset="docs/showcase/grid-light.svg"><img src="docs/showcase/grid.svg" alt="Календарь активности. Активных дней — 2, рекорд подряд — 1" width="100%"></picture></a>
</p>

<p align="center">
  <a href="https://rnsnwk-afk.github.io/portfolio-terminal-site/#stats"><picture><source media="(prefers-color-scheme: light)" srcset="docs/showcase/events-light.svg"><img src="docs/showcase/events.svg" alt="Коммиты за последние 30 дней — 6" width="100%"></picture></a>
</p>

<p align="center">
  <a href="https://github.com/rnsnwk-afk/portfolio-terminal-site/tree/main"><picture><source media="(prefers-color-scheme: light)" srcset="docs/showcase/terminal-light.svg"><img src="docs/showcase/terminal.svg" alt="Клонировать portfolio-terminal-site через Git" width="100%"></picture></a>
</p>

Данные на 19 декабря 2026 г. Учтены коммиты в [основной ветке](https://github.com/rnsnwk-afk/portfolio-terminal-site/commits/main/). Доли языков рассчитаны по объёму кода в GitHub Linguist.

<p align="center">
  <a href="https://rnsnwk-afk.github.io/portfolio-terminal-site/#stats">Статистика на сайте</a> · <a href="https://github.com/rnsnwk-afk/portfolio-terminal-site/activity">Активность</a> · <a href="https://github.com/rnsnwk-afk/portfolio-terminal-site/actions">Сборки</a> · <a href="https://github.com/rnsnwk-afk/portfolio-terminal-site/releases">Релизы</a>
</p>

</details>

<p align="center">
  <a href="https://rnsnwk-afk.github.io/rnsnwk-afk/"><picture><source media="(prefers-color-scheme: light)" srcset="docs/showcase/chase-light.svg"><img src="docs/showcase/chase.svg" alt="Все проекты severom" width="100%"></picture></a>
</p>

<p align="center">
  <a href="https://github.com/rnsnwk-afk/portfolio-terminal-site/discussions"><img src="docs/showcase/discuss.svg" alt="Обсудить" width="133"></a> &nbsp; <a href="https://github.com/rnsnwk-afk/portfolio-terminal-site/releases/tag/showcase-2026.12"><img src="docs/showcase/assets.svg" alt="Оформление" width="161"></a>
</p>

<p align="center">
  <a href="https://rnsnwk-afk.github.io/rnsnwk-afk/">Портфолио</a> · <a href="https://github.com/rnsnwk-afk/portfolio-terminal-site/releases">Релизы</a> · <a href="LICENSE">Лицензия</a> · <a href="docs/showcase/README.md">Об оформлении</a>
</p>

<p align="center">
  <a href="#top"><picture><source media="(prefers-color-scheme: light)" srcset="docs/showcase/footer-light.svg"><img src="docs/showcase/footer.svg" alt="Наверх" width="100%"></picture></a>
</p>
