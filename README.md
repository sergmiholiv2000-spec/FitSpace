# FitSpace — сайт платформы для учёта тренировок

Многостраничный сайт по макету: лендинг, страницы «Для тренеров», «Для клиентов»,
«Возможности», «Тарифы», «Вход», а также рабочие кабинеты тренера и клиента.

Стек: **Vite + React 19 + TypeScript**, роутинг через `react-router-dom`,
компонентная документация в **Storybook**, тесты на **Vitest + Testing Library**.

## Запуск

```bash
npm install
npm run dev          # сайт: http://localhost:5173
npm run storybook    # Storybook: http://localhost:6006
npm test             # тесты один раз
npm run build        # проверка типов + production-сборка
```

## Структура

```
src/
├─ components/
│  ├─ ui/          # Button, Badge, Avatar, ProgressBar, Icon, Photo, SectionHeading
│  ├─ layout/      # Header, Footer, SiteLayout
│  ├─ landing/     # PageHero, PricingCards
│  ├─ widgets/     # графики, календари, клиентские карточки, чат, дневник, трекеры
│  └─ app/         # AppShell — оболочка кабинетов (сайдбар, топбар)
├─ pages/          # 8 страниц + 404
├─ data/mock.ts    # демо-данные и ссылки на фото
├─ lib/            # cx(), построение сглаженных SVG-путей
├─ styles/         # токены, база, UI, лендинг, дашборды, страницы
└─ test/           # setup для Vitest
```

## Страницы

| Маршрут | Страница |
| --- | --- |
| `/` | Лендинг: hero, цифры, возможности, блоки для тренеров и клиентов, тарифы |
| `/trainers` | Для тренеров |
| `/clients` | Для клиентов |
| `/features` | Возможности |
| `/pricing` | Тарифы, сравнение, FAQ |
| `/login` | Вход с выбором роли (тренер / клиент) |
| `/dashboard/trainer` | Кабинет тренера: клиенты, календарь недели, чат, программы |
| `/dashboard/client` | Дневник клиента: программы, расписание, графики, дневник справа |

## Дизайн-система

Токены лежат в `src/styles/tokens.css`: палитра шалфей/крем/пэрсик, радиусы,
тени, шрифты `Onest` (заголовки) и `Manrope` (текст). Компоненты используют
классы вида `btn`, `card`, `panel`, `client-card`, `schedule__event`.

## Интерактив

- Отметки упражнений и прогресс тренировки (`WorkoutChecklist`).
- Трекер воды: клик по стакану заполняет его, повторный клик — очищает.
- Чат с клиентом: отправка сообщений и быстрых ответов.
- Дневник клиента: сворачивание и запрос тренеру.
- Вход с выбором роли и валидацией email → переход в нужный кабинет.

## Storybook

Истории покрывают UI-примитивы (Button, Badge, ProgressBar, Avatar) и виджеты
(графики, календари, чат, чек-лист, вода, карточки клиентов, дневник, тарифы,
шапку сайта). Запуск: `npm run storybook`.

## Тесты

```
src/App.test.tsx                                  # роутинг, лендинг, кабинеты, 404, вход
src/components/widgets/WorkoutChecklist.test.tsx
src/components/widgets/WaterTracker.test.tsx
src/components/widgets/ChatPanel.test.tsx
src/components/widgets/DiaryPanel.test.tsx
```

## Фотографии

Фото подключены по ссылкам Unsplash и наложены на пастельные панели в режиме
`mix-blend-mode: multiply` — так они попадают в палитру независимо от исходника.
Если изображение недоступно, остаётся градиентная панель с ботанической ветвью,
поэтому вёрстка не ломается.
