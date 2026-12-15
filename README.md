# Автоматизований тестовий фреймворк Swag Labs (`qa-automation`)

Комплексний фреймворк автоматизації тестування, розроблений у межах дисципліни **«Автоматизація тестування»** (4 курс, спеціальність 121 «Інженерія програмного забезпечення», ДВНЗ «УжНУ»).

## 1. Призначення та піраміда тестування

Фреймворк покриває тестуванням серверну бізнес-логіку розрахунку знижок (`src/`), REST API ендпоінти Express-сервера (`src/app.ts`) та наскрізні користувацькі сценарії вебзастосунку **Swag Labs** (`https://www.saucedemo.com`).

Розподіл автоматизованих перевірок відповідає **піраміді тестування** (понад **40 тестів** на трьох рівнях):

| Рівень піраміди | Каталог та інструмент | Кількість тестів | Що перевіряється |
| :--- | :--- | :---: | :--- |
| **1. Модульні (Unit)** | `tests/unit/*.spec.ts` (**Vitest**) | **24+** | Чисті функції розрахунку знижок (`loyaltyDiscount.ts`, `discount.ts`), межові значення `1999/2000/2001`, стеля `0.25`, винятки `INVALID_PROMO`, мутаційна стійкість. |
| **2. Інтеграційні / API** | `tests/api/*.spec.ts` (**Supertest / Vitest**) | **8+** | HTTP-ендпоінти локального API-сервера (`GET /health`, `POST /orders`, коди стану `200/400/404`, валідація JSON-тіла запиту). |
| **3. Наскрізні UI (E2E + Visual)** | `tests/lab7/`, `tests/lab8/`, `tests/lab9/`, `tests/lab10/` (**Playwright**) | **50+** | Автентифікація, збереження стану сесії, каталог, картка товару, кошик, оформлення замовлення з фабриками Faker, межові прізвища, візуальна регресія (`@visual`). |

## 2. Структура проєкту

```text
qa-automation/
├── .github/workflows/tests.yml      # 4-рівневий конвеєр CI/CD (quick -> smoke -> 4 shards -> report)
├── scripts/summarize-pr-results.mjs # Скрипт підсумку прогону у коментарі до PR (ЛР № 9, Варіант 5)
├── specs/cart-test-plan.md          # План тестування сторінки кошика від агента Playwright Planner (ЛР № 10)
├── src/
│   ├── app.ts                       # Express REST API застосунок
│   ├── loyaltyDiscount.ts           # Бізнес-логіка знижок
│   └── discount.ts                  # Модуль знижок для експерименту з оракулом та мутаціями (ЛР № 10)
├── tests/
│   ├── unit/                        # Модульні тести Vitest (включно з discount.oracle-*.spec.ts)
│   ├── lab7/                        # Складні сценарії UI: таблиці, діалоги, файли, фрейми, вкладки
│   ├── lab8/                        # Page Object Model, фікстури, збереження стану автентифікації, Faker
│   ├── lab9/                        # Теги @smoke, іменовані кроки test.step, Allure Report
│   └── lab10/                       # Агенти Playwright, tricky-last-names.json, візуальні тести @visual
├── Dockerfile                       # Образ mcr.microsoft.com/playwright:v1.56.0-noble
├── .dockerignore                    # Виключення node_modules, звітів, .auth та .git зі збірки образу
├── playwright.lab9.config.ts        # Конфігурація Playwright для CI/CD, шардування та Allure
└── playwright.lab10.config.ts       # Конфігурація Playwright для агентів, межових даних та @visual
```

## 3. Команди запуску (локально та в Docker)

### Локальний запуск
```bash
# Встановлення залежностей та браузерів
npm ci
npx playwright install chromium

# Модульні тести (Vitest, включно з експериментом оракула та мутаціями ЛР № 10)
npx vitest run

# Тести ЛР № 9 (з генерацією Allure-результатів)
npm run test:lab9
npm run allure:generate && npm run allure:open

# Тести ЛР № 10 (функціональні без візуального знімка problem_user)
npx playwright test --config playwright.lab10.config.ts --grep-invert @visual

# Візуальні тести ЛР № 10 (оновлення еталонів та перевірка)
npx playwright test --config playwright.lab10.config.ts --grep @visual --update-snapshots
npx playwright test --config playwright.lab10.config.ts --grep @visual

# Перевірка стабільності набору (5 повторів у 4 паралельних воркери)
npx playwright test --config playwright.lab10.config.ts --grep-invert @visual --repeat-each=5 --workers=4
```

### Запуск у Docker-контейнері
```bash
# Збірка образу
docker build -t shop-tests .

# Запуск набору ЛР № 9 із монтуванням каталогів звітів
docker run --rm \
  -v "${PWD}/playwright-report-lab9:/app/playwright-report-lab9" \
  -v "${PWD}/test-results-lab9:/app/test-results-lab9" \
  shop-tests

# Генерація та перевірка візуальних еталонів усередині Linux-контейнера
docker run --rm -v "${PWD}:/app" shop-tests \
  npx playwright test --config playwright.lab10.config.ts --grep @visual --update-snapshots
```

## 4. Опис конвеєра CI/CD (GitHub Actions)

Файл `.github/workflows/tests.yml` реалізує чотирирівневий конвеєр:
1. **`1. Quick Checks (Lint & TypeCheck)`** — перевірка лінтером `eslint` та компілятором `tsc --noEmit`.
2. **`2. Smoke Suite (@smoke)`** — швидкий запуск критичних сценаріїв у Docker-контейнері `mcr.microsoft.com/playwright:v1.56.0-noble`.
3. **`3. Full Regression (Shard 1/4 .. 4/4)`** — паралельний прогін повної регресії на 4 шардах (`fail-fast: false`) з вивантаженням `blob-report` та `allure-results`.
4. **`4. Merge Reports & PR Summary`** — злиття blob-звітів в єдиний HTML-звіт (`full-report`), генерація `allure-report` та автоматичний коментар у Pull Request зі статистикою прогону.
