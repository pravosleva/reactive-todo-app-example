# Reactive Todo App — Демонстрация Zero-VDOM JSX (`/dom`) и Роутера (`/router`)

Практический пример полноценного SPA-приложения на базе **`@pravosleva/reactive-engine` v3.1+**, построенного **без React, Vue и сторонних роутеров**.

Главный фокус этого репозитория — показать на живом, понятном коде, как работают два новых экспериментальных модуля библиотеки:
1. **`@pravosleva/reactive-engine/dom`** — декларативный рендерер без Virtual DOM (`~2.2 kB` Gzip), где функции компонентов вызываются **ровно один раз при монтировании**, а сигналы напрямую обновляют конкретные текстовые узлы `Text`, атрибуты и стили.
2. **`@pravosleva/reactive-engine/router`** — клиентский роутер на сигналах (`~1.4 kB` Gzip) с динамическими параметрами (`:id`), `query`-параметрами, навигационными хуками и автоматической очисткой скоупов при смене страниц.

## Итоги сборки (Vite + TypeScript)

Единственная runtime-зависимость проекта — **`@pravosleva/reactive-engine`**. Вся логика, JSX-рантайм, роутер, фильтрация и синхронизация с `localStorage` укладываются в **14.69 kB Gzip**:

| Артефакт сборки | Исходный размер | Gzip |
| :--- | :---: | :---: |
| **`dist/assets/index-*.js`** (Весь JS: ядро + `/dom` + `/router` + код приложения) | `45.39 kB` | **`14.69 kB`** |
| **`dist/assets/index-*.css`** | `2.88 kB` | `0.94 kB` |
| **`dist/index.html`** | `0.40 kB` | `0.29 kB` |

*Время полной production-сборки (`vite build`): **294 ms**.*

## Что реализовано в приложении

* **Декларативный Zero-VDOM JSX без перерисовок (`src/pages/`):**
  * Компоненты вызываются один раз как конструкторы DOM-дерева — внутри нет `React.memo`, `useMemo`, `useCallback` и массивов зависимостей.
  * Условный рендер (`<Show>`) и списки с переиспользованием DOM-узлов по ключу (`<For>`).
  * Точечные реактивные стили и классы (`class={() => ...}`, `style={{ color: () => ... }}`).
* **Клиентский роутинг на сигналах (`src/main.tsx`, `src/pages/TaskDetailsPage.tsx`):**
  * Режим `hash` (`#/`, `#/task/:id`, `#/about`) — работает на любом статическом хостинге и GitHub Pages без настройки fallback на сервере.
  * Компонент `<Link>` автоматически переключает класс `.active` без перерисовки навигационного меню.
  * `<RouterView>` гарантированно очищает все подписки и эффекты ушедшей страницы при переходе.
* **Суверенная бизнес-логика (`src/TodoService.ts`):**
  * Сервис на базе `BaseREServiceEnhanced`, подключаемый в JSX через `inject(TodoService)`.
  * Создание задач с валидацией пустого ввода (ошибка автоматически гаснет при начале ввода).
  * Автоматический сбор уникальных тегов из задач (`computed`), добавление новых тегов, фильтрация по тегам и мгновенный поиск.
  * Переключаемая в интерфейсе реактивная синхронизация состояния с `localStorage` (`effect`).

## Структура проекта

```text
reactive-todo-app-example/
├── index.html                    # Точка входа HTML
├── package.json                  # Единственная зависимость: @pravosleva/reactive-engine
├── tsconfig.json                 # Настройка jsxImportSource: "@pravosleva/reactive-engine/dom"
├── vite.config.ts                # Минимальный конфиг Vite без лишних плагинов
└── src/
    ├── main.tsx                  # Инициализация движка, роутера и mount()
    ├── App.tsx                   # Каркас приложения: шапка, <Link>, тумблер localStorage и <RouterView>
    ├── TodoService.ts            # Суверенный сервис: сигналы, computed-фильтры и effect для localStorage
    ├── types.ts                  # Интерфейсы данных
    ├── styles.css                # Тёмная тема интерфейса
    └── pages/
        ├── TasksPage.tsx         # Главная страница: форма, теги, поиск и список <For>
        ├── TaskDetailsPage.tsx   # Страница задачи (#/task/:id): чтение router.params и смена статуса
        └── AboutPage.tsx         # Описание архитектуры демо
```

## Быстрый запуск локально

```bash
# 1. Установка зависимостей
yarn install

# 2. Запуск dev-сервера с HMR
yarn dev

# 3. Проверка типов и сборка production-бандла
yarn build
```

## Полезные ссылки

* **Основной репозиторий и документация:** [reactive-engine](https://github.com/garage-13/reactive-engine); [дока](https://pravosleva.pro/reactive-engine/)
* **Руководства по паттернам:**
  * Декларативный Zero-VDOM рендеринг в JSX (`/dom`)
  * Клиентский роутинг на сигналах (`/router`)
* **Сравнительный бенчмарк с React, Vue, Angular и Preact:** [compare-radars](https://github.com/pravosleva/compare-radars)
