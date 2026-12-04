# 📊 Product Analytics Dashboard

AI-powered аналитический дашборд для продуктовых менеджеров и руководителей.

## Структура

```
docs/           — архитектурная документация (9 документов)
prototype/      — кликабельный HTML/CSS/JS прототип
```

## Прототип

Статический сайт — Chart.js CDN, без бэкенда.

```bash
cd prototype
python3 -m http.server 8090
# → http://localhost:8090
```

### 6 страниц
| Страница | Описание |
|----------|----------|
| 📈 Дашборд | KPI-карточки, DAU/Revenue тренды, retention, воронка |
| 🔍 Explorer | Поиск и фильтрация метрик по категориям |
| 🧮 Юнит-экономика | Интерактивные слайдеры LTV/CAC/Churn/Margin |
| 🎯 Воронка | Симулятор конверсий с прогнозом revenue |
| ⚖️ Сравнение | Side-by-side сравнение команд Alpha/Beta/Gamma |
| 🤖 AI-чат | Ассистент с инлайн-графиками |

## Архитектура

Ключевые документы в `docs/`:

- **ARCHITECTURE.md** — обзор системы
- **03-COMPONENTS.md** — компонентная модель
- **04-DATA-LAYER.md** — Semantic Layer + DWH
- **05-AI-AGENT.md** — AI-агент и Skills
- **06-MCP.md** — MCP-интеграция (Skills = MCP Tools)
- **07-FRONTEND.md** — фронтенд-архитектура
- **08-MODELING.md** — моделирование и предсказания
- **09-SECURITY.md** — безопасность и RBAC
- **10-ROADMAP.md** — план развития
- **11-TECH-STACK.md** — технологический стек

## Стек прототипа

HTML5 · CSS3 · Vanilla JS · Chart.js 4.x
