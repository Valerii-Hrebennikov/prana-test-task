# Cache Inspector Dashboard — пояснення коду

Односторінковий React-застосунок у стилі адмін-панелі (Grafana-like), який демонструє:

- генерацію і збереження **session token** в `localStorage`
- **polling** кожні 5 секунд + пауза/відновлення
- базову “інспекцію” `localStorage` через утиліти (з метаданими часу запису)
- просту візуалізацію метрик (прогрес-бари + sparkline SVG)

## Структура

Основний код у `src/`:

- `src/index.tsx` — entrypoint, монтує React в `#root`
- `src/App.tsx` — кореневий компонент дашборда
- `src/index.css` — Tailwind + базова темна тема
- `src/components/**` — UI та панелі дашборда
- `src/hooks/**` — кастомні React-хуки (polling, token, metrics)
- `src/utils/**` — утиліти (time format, localStorage meta)

Конфіги:

- `tailwind.config.js` — де Tailwind шукає класи
- `postcss.config.js` — PostCSS-плагіни для Tailwind
- `tsconfig.json` — TypeScript налаштування
- `package.json` — залежності і скрипти

`package-lock.json` — автозгенерований lockfile npm (не документується построково, бо це машинний артефакт).

---

## Пояснення “кожен файл / кожен рядок”

Нижче я розбираю **кожен рядок** для файлів з ручним кодом/конфігами (тобто те, що читає/пише людина).

### `src/index.tsx`

1. `import React from 'react';` — імпорт React (потрібен для `React.StrictMode`).
2. `import ReactDOM from 'react-dom/client';` — React 18+ API для створення root.
3. `import './index.css';` — підключає глобальні стилі (Tailwind директиви + базова тема).
4. `import App from './App';` — імпорт кореневого компонента.
5. (порожній рядок) — просто візуальне розділення блоків.
6. `const root = ReactDOM.createRoot(` — створюємо React root.
7. `  document.getElementById('root') as HTMLElement` — беремо DOM-вузол `#root` і підказуємо TS, що він існує.
8. `);` — закриваємо виклик `createRoot`.
9. `root.render(` — запускаємо рендеринг.
10. `  <React.StrictMode>` — StrictMode у дев-режимі допомагає ловити сайд-ефекти.
11. `    <App />` — рендеримо застосунок.
12. `  </React.StrictMode>` — закриваємо StrictMode.
13. `);` — закриваємо `render`.
14. (порожній рядок) — розділення.
15. `// If you want...` — коментар CRA (залишився як довідка).
16. `// to log results...` — продовження довідкового коментаря.
17. `// or send to...` — продовження довідкового коментаря.

### `src/App.tsx`

1. `import React from "react";` — імпорт React (JSX runtime вже сучасний, але імпорт не заважає).
2. `import { AppShell } from "./components/layout/AppShell";` — layout-обгортка (заголовок + grid).
3. `import { LiveMetricsPanel } from "./components/LiveMetricsPanel";` — панель “Live Metrics”.
4. `import { SessionTokenPanel } from "./components/SessionTokenPanel";` — панель “Session Token”.
5. (порожній рядок) — розділення.
6. `function App() {` — оголошення кореневого компонента.
7. `  return (` — JSX повернення.
8. `    <AppShell>` — загальний layout.
9. `      <div className="lg:col-span-12">` — елемент сітки (на великих екранах займає 12 колонок).
10. `        <SessionTokenPanel />` — рендер панелі токена.
11. `      </div>` — закриття елемента сітки.
12. `      <div className="lg:col-span-12">` — другий елемент сітки.
13. `        <LiveMetricsPanel />` — рендер панелі метрик.
14. `      </div>` — закриття.
15. `    </AppShell>` — закриття layout.
16. `  );` — закриття return.
17. `}` — кінець компонента.
18. (порожній рядок) — розділення.
19. `export default App;` — експорт за замовчуванням (імпортується в `index.tsx`).

### `src/index.css`

1. `@tailwind base;` — підключає базові стилі Tailwind.
2. `@tailwind components;` — підключає компонентний шар Tailwind.
3. `@tailwind utilities;` — підключає utility-класи.
4. (порожній рядок) — розділення.
5. `@layer base {` — визначаємо стилі в базовому шарі Tailwind.
6. `  :root {` — CSS root.
7. `    color-scheme: dark;` — підказка браузеру: сторінка в темній схемі (scrollbars, form controls).
8. `  }` — кінець `:root`.
9. (порожній рядок) — розділення.
10. `  html,` — початок групового селектора.
11. `  body,` — продовження.
12. `  #root {` — додаємо кореневий div React.
13. `    height: 100%;` — дає можливість `min-h-full/min-h-screen` працювати передбачувано.
14. `  }` — закриття селекторів.
15. (порожній рядок) — розділення.
16. `  body {` — стилі body.
17. `    @apply m-0 font-sans antialiased bg-slate-950 text-slate-100;` — Tailwind `@apply`: без відступів, шрифт sans, згладжування, темний фон, світлий текст.
18. `  }` — закриття.
19. (порожній рядок) — розділення.
20. `  code {` — стилі для inline/blocks коду.
21. `    @apply font-mono;` — моноширинний шрифт.
22. `  }` — закриття.
23. `}` — закриття `@layer`.

### `src/components/layout/AppShell.tsx`

1. `import React from "react";` — імпорт React.
2. (порожній рядок) — розділення.
3. `export function AppShell...` — експорт layout-компонента, приймає `children`.
4. `  return (` — JSX.
5. `    <div className="min-h-full">` — контейнер на повну висоту.
6. `      <div className="mx-auto max-w-6xl px-4 py-8">` — центрування, ширина, падінги.
7. `        <header ...>` — верхній заголовок.
8. `          <div ...>` — рядок з title та підписом.
9. `            <div className="min-w-0">` — дозволяє `truncate` нормально працювати.
10. `              <h1 ...>` — назва сторінки.
11. `                Cache Inspector Dashboard` — текст заголовка.
12. `              </h1>` — закриття.
13. `              <p ...>` — підзаголовок/опис.
14. `                Grafana-like demo: ...` — текст опису.
15. `              </p>` — закриття.
16. `            </div>` — закриття лівого блоку.
17. `            <div ...>` — правий підпис (ховається на маленьких екранах).
18. `              localStorage • polling • basic safety` — короткі “теги”.
19. `            </div>` — закриття.
20. `          </div>` — закриття header-row.
21. `        </header>` — закриття header.
22. `        <main ...>{children}</main>` — grid-контейнер; сюди вставляються панелі.
23. `      </div>` — закриття контейнера.
24. `    </div>` — закриття outer.
25. `  );` — закриття return.
26. `}` — кінець компонента.

### `src/components/ui/Panel.tsx`

1. `import React from "react";` — імпорт React.
2. (порожній рядок) — розділення.
3. `export function Panel({ ... }) {` — панель-контейнер з `title`, optional `right` і `children`.
4. `  return (` — JSX.
5. `    <section className="...">` — обгортка панелі: border, напівпрозорий фон, тінь.
6. `      <header className="...">` — шапка панелі.
7. `        <div className="min-w-0">` — для `truncate`.
8. `          <h2 className="...">{title}</h2>` — заголовок панелі.
9. `        </div>` — закриття.
10. `        {right ? <div ...>{right}</div> : null}` — правий слот (кнопки/статус).
11. `      </header>` — закриття.
12. `      <div className="px-4 py-4">{children}</div>` — контент панелі.
13. `    </section>` — закриття.
14. `  );` — закриття return.
15. `}` — кінець компонента.

### `src/components/ui/Button.tsx`

1. `import React from "react";` — імпорт React.
2. (порожній рядок) — розділення.
3. `type Variant = ...` — дозволені варіанти кнопок.
4. (порожній рядок) — розділення.
5. `const styles ...` — мапа variant → Tailwind-класи.
6–12. Рядки зі значеннями класів для `primary/ghost/danger` — задають фон/текст/бордер/hover.
13. (порожній рядок) — розділення.
14. `export function Button({ ...props }: ...) {` — компонент-кнопка; приймає стандартні props + `variant/size`.
15. `const sizeCls = ...` — вибір класів розміру.
16. `return (` — JSX.
17. `<button {...props} className={[...].join(" ")} />` — прокидуємо props і збираємо className:
18. базові класи (flex, border, transition)
19. фокус-ring
20. disabled-стан
21. size
22. variant styles
23. зовнішній `props.className` якщо передали
24. `].join(" ")}` — фінальна строка класів.
25. `/>` — самозакритий `button`.
26. `);` — закриття return.
27. `}` — кінець компонента.

### `src/components/ui/Badge.tsx`

1. `import React from "react";` — імпорт.
2. (порожній рядок) — розділення.
3. `export function Badge...` — маленький індикатор-лейбл (tone + children).
4–9. Типи пропсів.
10. `const toneCls = ...` — вибір палітри під tone.
11–19. Тернарні гілки: success/error/warn/live/neutral → різні border/bg/text.
20. (порожній рядок) — розділення.
21. `return (` — JSX.
22–29. `<span className=[...]>` — базові класи + `toneCls`.
30. `);` — закриття.
31. `}` — кінець.

### `src/components/ui/ProgressBar.tsx`

1. `import React from "react";` — імпорт.
2. (порожній рядок) — розділення.
3. `export function ProgressBar...` — прогрес-бар 0..100, з tone.
4–9. Деструктуризація і типи пропсів.
10. `const v = ...` — кламп значення в 0..100.
11–16. `const grad = ...` — вибір градієнта під tone.
17. (порожній рядок) — розділення.
18–25. JSX: зовнішній контейнер + внутрішній div шириною `${v}%`.
26. `}` — кінець.

### `src/components/ui/Sparkline.tsx`

1. `import React from "react";` — імпорт.
2. (порожній рядок) — розділення.
3. `function pointsFrom...` — допоміжна функція: перетворює масив чисел у SVG `points`.
4. `if (values.length === 0) return "";` — якщо даних немає.
5–7. `min/max/span` — межі для нормалізації (span не 0).
8. (порожній рядок) — розділення.
9–10. `innerW/innerH` — робоча область без падінгу.
11. (порожній рядок) — розділення.
12–18. `.map(...)` — рахуємо `x/y` для кожної точки, округляємо, з’єднуємо в рядок.
19. `}` — кінець helper.
20. (порожній рядок) — розділення.
21. `export function Sparkline({ ... }) {` — компонент графіка.
22–31. Пропси: `values`, `tone`, `width`, `height`.
32–33. `stroke` — колір лінії.
34–39. `fill` — колір заливки під лінією.
40. (порожній рядок) — розділення.
41. `const pts = ...` — отримуємо точки.
42–44. `const area = ...` — SVG path для заповнення області під лінією (якщо є точки).
45. (порожній рядок) — розділення.
46–77. JSX `svg`:
55–63. фонова “карточка” `rect` (темний фон + border).
64. area path (умовно).
65–74. polyline (умовно) — сама лінія.
75–77. закриття.
78. `}` — кінець компонента.

### `src/hooks/useInterval.ts`

1. `import { useEffect, useRef } ...` — React-хуки.
2. (порожній рядок) — розділення.
3. `export function useInterval...` — кастомний інтервал.
4. `const cbRef = useRef(callback);` — зберігаємо callback в ref.
5. `cbRef.current = callback;` — завжди оновлюємо ref на актуальний callback.
6. (порожній рядок) — розділення.
7. `useEffect(() => { ... }, [delayMs]);` — запускає/перезапускає інтервал коли змінюється delay.
8. `if (delayMs === null) return;` — null означає “пауза”.
9. `setInterval` — періодично викликає актуальний callback з ref.
10. cleanup — чистить інтервал.
11. кінець effect.
12. `}` — кінець хука.

### `src/hooks/useLiveMetrics.ts`

1. `import ...` — `useMemo/useState` + `useInterval`.
2. (порожній рядок).
4–8. `export type LiveMetrics` — shape метрик.
10–14. `export type LiveMetricsSeries` — shape історії значень.
16–18. `clamp01` — кламп 0..1.
20–22. `clamp100` — кламп 0..100 і округлення.
24–29. `nextDrifted` — генератор наступного значення з шумом/дрейфом та межами.
31. `export function useLiveMetrics(...)` — хук метрик.
32. `isLive` — чи активний polling.
34–38. `state` — поточні значення метрик (ініціалізація з випадкових).
40–44. `series` — історія для графіків.
46–66. `useInterval(...)` — кожні `pollMs` генеруємо нове значення, оновлюємо `state` і `series` (обрізаємо історію до `historySize`).
68–71. `maxSessions` — максимальне значення активних сесій (щоб нормалізувати в 0..100).
73–76. `normalizedSessionsSeries` — перетворює сесії у відсотки для графіка.
78–84. `return { ... }` — повертаємо API хука.

### `src/hooks/useSessionToken.ts`

1. `import ...` — React hooks + утиліти storage meta.
4–8. `SessionTokenState` — тип стану, який показує UI.
10. `TOKEN_KEY` — ключ localStorage.
12–18. `randomTokenHex` — генератор 64-символьного hex токена через `crypto.getRandomValues`.
20. `export function useSessionToken()` — хук токена.
21. `tick` — змушує компонент перерендерюватись щосекунди, щоб рахувати “age”.
23–35. `ensure` — гарантує що токен існує у localStorage + має `createdAt` у meta index.
37. `useMemo(() => ensure(), [])` — виконуємо `ensure` один раз на mount.
39–42. `setInterval` кожну секунду збільшує `tick` — UI оновлює “Age”.
44–48. `state` — збираємо стан (token/createdAt/age).
50–58. `clearCache` — очищає `localStorage`, генерує новий токен, записує з meta, тригерить render.
60–66. `refreshFromStorage` — “м’яке” оновлення, якщо токен і createdAt є.
68. `return ...` — повертаємо API.

### `src/utils/time.ts`

1–3. `formatDateTime` — `ms → локальний datetime`.
5–13. `formatDuration` — `ms → читабельний age` (h/m/s).

### `src/utils/storage.ts`

1. `StorageMetaIndex` — мапа `key → writtenAtMs`.
3. `META_KEY` — ключ, де зберігаємо meta index.
5–7. `nowMs()` — `Date.now()` як функція.
9–23. `readMetaIndex` — читає meta index з JSON, валідує типи, повертає `{}` при помилці.
25–30. `writeMetaIndex` — записує meta index назад.
32–38. `getWrittenAtMs` — отримати timestamp для ключа.
40–50. `setItemWithMeta` — `setItem` + оновлення meta index.
52–59. `removeItemWithMeta` — `removeItem` + видалення timestamp з meta index.
61–64. `clearStorageWithMeta` — `storage.clear()`; meta index теж зітреться.
66–71. `StorageEntry` — тип рядка для інспектора.
73–85. `listStorageEntries` — бере всі ключі `localStorage`, сортує, додає `writtenAtMs`, позначає meta index.

### `src/components/SessionTokenPanel.tsx`

1. `import React ...` — імпорт.
2. `useSessionToken` — хук, який тримає токен.
3. `formatDateTime/formatDuration` — форматування часу.
4–5. UI-компоненти.
7. `export function SessionTokenPanel()` — панель.
8. `const { state, clearCache } ...` — стан і action.
10–57. JSX панелі:
11–18. `Panel` з кнопкою `Clear Cache` (викликає `clearCache`).
19–27. показ токена в `font-mono`.
29–54. три “картки”: created at / age / safety.

### `src/components/LiveMetricsPanel.tsx`

1–7. імпорти: хук + UI.
9. `export function LiveMetricsPanel()` — панель метрик.
10. `useLiveMetrics(5000, 24)` — polling 5с, історія 24 точки.
12–53. JSX:
13–23. `Panel` з badge Live/Paused і кнопкою pause/resume.
24–51. три `MetricCard`: CPU/Memory/Sessions.
56–81. `MetricCard` — маленький card з label/value/chart/bar.

---

## Tailwind / PostCSS конфіги

### `tailwind.config.js`

1. `/** @type ... */` — JSDoc для автокомпліта.
2. `module.exports = {` — конфіг.
3. `content: ["./src/**/*.{js,jsx,ts,tsx}"],` — Tailwind сканує ці файли і генерує тільки потрібні класи.
4–6. `theme.extend` — місце для кастомізації.
7. `plugins: [],` — плагіни (поки пусто).
8. `}` — кінець.

### `postcss.config.js`

1. `module.exports = {` — конфіг.
2–5. `plugins` — підключає Tailwind і Autoprefixer.
6. `}` — кінець.

---

## Публічні файли

### `public/index.html`

Це HTML-шаблон CRA. Ключове:

- рядок з `<div id="root"></div>` — контейнер, куди монтується React (`src/index.tsx`)
- `<title>Prana test task</title>` — заголовок вкладки

### `public/robots.txt`

1. Коментар з посиланням.
2. `User-agent: *` — для всіх роботів.
3. `Disallow:` — нічого не забороняємо.

### `public/manifest.json`

Опис PWA-метаданих (ім’я, іконки, кольори). CRA-шаблон, на функціонал дашборда не впливає.

