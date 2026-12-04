# Learning Catalog

Навчальний застосунок на TypeScript і Vite (лабораторна робота № 1).
Показує перелік навчальних ресурсів, їх кількість, загальну тривалість
і тривалість незавершених матеріалів.

## Вимоги

- Windows 11 з WSL 2 та Ubuntu
- Docker Desktop (з увімкненою інтеграцією WSL)
- Git

Node.js 22, Vite 7.1.7 і TypeScript 5.9.3 працюють у контейнері.

## Запуск

```bash
git clone <адреса-репозиторію> learning-catalog
cd learning-catalog
docker compose run --rm --no-deps --entrypoint npm app ci
docker compose up
```

Відкрити у браузері: http://localhost:5173

## Команди

| Команда | Призначення |
| --- | --- |
| `docker compose exec app npm run typecheck` | Перевірка типів |
| `docker compose exec app npm run build` | Збірка у каталог dist |
| `docker compose exec app npm run preview -- --host 0.0.0.0` | Перегляд збірки на http://localhost:4173 |
| `docker compose exec app node checks/summary.check.ts` | Перевірка обчислень |
| `docker compose down` | Зупинка та прибирання контейнерів |

## Структура

- `src/models` — модель даних
- `src/data` — локальні дані
- `src/utils` — обчислення
- `src/render-catalog.ts` — відображення
- `src/main.ts` — точка входу
- `checks` — перевірка обчислень

## Контрольні значення

Базовий набір: 3 ресурси, 135 хв загалом, 105 хв залишку, 1 завершений.
Порожній набір: 0, 0, 0, 0.