# 10. Этапы реализации (Roadmap)

## Phase 1: FOUNDATION (4-6 недель)

**Цель**: базовая инфраструктура + первые графики

| # | Задача | Описание |
|---|--------|----------|
| 1.1 | **Semantic Layer** | Определить 10-15 ключевых метрик, маппинг → SQL, конфиг YAML, Query Engine |
| 1.2 | **API Layer** | REST: `GET /metrics/{name}?period=...`, Auth (JWT/OAuth2), Dashboard CRUD, кэш Redis |
| 1.3 | **Frontend MVP** | Dashboard page с grid, 3-4 типа виджетов (KPI card, line, bar, table), фильтры |
| 1.4 | **Collector Skill** | Scheduled data refresh, агрегация по конфигу, cache warming |

**Результат**: продакт может создать дашборд с базовыми метриками, данные обновляются автоматически.

---

## Phase 2: AI AGENT (3-4 недели)

**Цель**: AI-ассистент с базовыми скилами

| # | Задача | Описание |
|---|--------|----------|
| 2.1 | **Agent Core** | LLM интеграция, system prompt, conversation memory, streaming (SSE) |
| 2.2 | **Basic Skills** | `query_metrics`, `build_chart`, `list_metrics`, `save_to_dashboard` |
| 2.3 | **Chat UI** | Chat interface, inline chart rendering, "добавить на дашборд" |
| 2.4 | **Metric Catalog UI** | Browse метрики, описания, quick preview |

**Результат**: продакт спрашивает агента "покажи DAU" → получает график → сохраняет на дашборд.

---

## Phase 3: MODELING & COMPARISON (3-4 недели)

**Цель**: моделирование и кросс-командное сравнение

| # | Задача | Описание |
|---|--------|----------|
| 3.1 | **Unit Economics** | Calculator UI, автозаполнение из DWH, what-if сценарии |
| 3.2 | **Funnel & Promo** | Визуальный воронка builder, promo simulator |
| 3.3 | **Team Comparison** | Compare page (side-by-side), нормализация, бенчмарки |
| 3.4 | **Advanced Skills** | `calculate_unit_economics`, `simulate_funnel`, `simulate_promo`, `compare_teams`, `get_insights` |
| 3.5 | **Notifications** | Алерты при аномалиях, дайджесты, Slack/Telegram |

**Результат**: полноценное моделирование из UI и через агента, сравнение команд.

---

## Phase 4: MCP & POLISH (2-3 недели)

**Цель**: MCP сервер + продакшн-готовность

| # | Задача | Описание |
|---|--------|----------|
| 4.1 | **MCP Server** | Expose skills как MCP Tools + Resources, auth (API keys), документация |
| 4.2 | **Advanced Features** | Dashboard templates, scheduled reports (PDF), embedding, custom metrics |
| 4.3 | **Performance** | Query optimization, aggressive caching, load testing, monitoring |
| 4.4 | **UX Polish** | Onboarding, tooltips, mobile-responsive, dark theme |

**Результат**: внешние AI-клиенты подключаются через MCP. Продакшн-ready.

---

## Общий таймлайн

```
Неделя:  1   2   3   4   5   6   7   8   9  10  11  12  13  14  15  16
Phase 1: ████████████████████████
Phase 2:                         ████████████████
Phase 3:                                         ████████████████
Phase 4:                                                         ████████████
         │                       │                │               │
         MVP v0.1                AI Agent v0.2    Full v0.3       Production v1.0
```
