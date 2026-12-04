# 11. Рекомендации по стеку

## Вариант A: Python-first (рекомендуемый для data-heavy)

| Слой | Технология | Почему |
|------|-----------|--------|
| **Backend API** | FastAPI | Async, быстрый, отличная типизация |
| **Agent Framework** | LangChain / LangGraph | Зрелая экосистема tools/skills |
| **LLM** | OpenAI GPT-4o / Claude 3.5 | Function calling |
| **Frontend** | React + TypeScript | Компонентная библиотека |
| **Charts** | Recharts / Apache ECharts | Гибкость, производительность |
| **Dashboard Grid** | react-grid-layout | Drag & drop виджеты |
| **Cache** | Redis | Быстрый, pub/sub для real-time |
| **Config DB** | PostgreSQL | Дашборды, пользователи, конфиги |
| **MCP SDK** | mcp-python / @modelcontextprotocol/sdk | Официальные SDK |
| **Task Queue** | Celery / APScheduler | Scheduled data collection |

## Вариант B: TypeScript-first (единый стек)

| Слой | Технология |
|------|-----------|
| **Backend** | Nest.js / Next.js API Routes |
| **Agent** | Vercel AI SDK / LangChain.js |
| **Frontend** | Next.js + React |
| **Charts** | Tremor / Recharts |
| **MCP** | @modelcontextprotocol/sdk |
| **ORM** | Prisma / Drizzle |

## Вариант C: Гибрид

Адаптируем под существующий стек в проекте. Backend на том же 
языке/фреймворке, фронтенд встраивается в существующий UI.

---

## 📐 Ключевые архитектурные принципы

1. **Semantic Layer First** — не давать прямой доступ к SQL. 
   Всё через абстракцию метрик.

2. **Skills = MCP Tools** — одна реализация бизнес-логики, 
   два интерфейса (внутренний agent + MCP).

3. **Config-driven** — метрики, дашборды, расписание — всё в конфигах.

4. **Cache-heavy** — DWH не должен страдать от ad-hoc запросов.

5. **Progressive Disclosure** — от простых готовых дашбордов 
   к моделированию и агенту.

6. **Team-scoped by default** — данные изолированы по командам, 
   кросс-команда — явный opt-in.

---

## 🚀 С чего начать прямо сейчас

1. **Провести аудит DWH** — какие таблицы и метрики уже считаются
2. **Определить 10 ключевых метрик** с формулами — Semantic Layer v1
3. **Выбрать стек** (см. варианты выше)
4. **Начать Phase 1** — Query Engine + простой фронт с 2-3 графиками
5. **Показать стейкхолдерам** MVP через 2-3 недели
