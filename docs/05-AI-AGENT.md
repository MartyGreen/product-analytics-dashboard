# 5. AI-Агент и Скилы

## 5.1 Архитектура агента

```
┌─────────────────────────────────────────────────────────────┐
│  AI AGENT                                                   │
│                                                             │
│  ┌─ Core ─────────────────────────────────────────────────┐ │
│  │  • LLM (GPT-4o / Claude / self-hosted)                │ │
│  │  • System Prompt с контекстом платформы               │ │
│  │  • Conversation Memory (short + long term)            │ │
│  │  • Tool/Function Calling                              │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─ Skills (Tools) ───────────────────────────────────────┐ │
│  │  📊 query_metrics         — запрос метрик из DWH       │ │
│  │  📈 build_chart           — генерация графика          │ │
│  │  🔍 compare_teams         — сравнение между командами  │ │
│  │  💰 calculate_unit_econ   — расчёт юнит-экономики      │ │
│  │  🎯 simulate_funnel       — симуляция воронки          │ │
│  │  🏷️ simulate_promo        — моделирование акций        │ │
│  │  📋 list_metrics          — каталог метрик             │ │
│  │  💾 save_to_dashboard     — сохранить на дашборд       │ │
│  │  📑 get_insights          — аномалии и тренды          │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

## 5.2 Примеры взаимодействия

```
👤 "Покажи DAU за последний месяц по дням"
🤖 → query_metrics(metric="dau", period="last_30d", granularity="day")
   → build_chart(type="line", data=..., title="DAU за 30 дней")
   → "DAU стабилен ~12K, рост 3% WoW. Пик в среду, провал в выходные."

👤 "Сравни с командой B"
🤖 → compare_teams(teams=["A","B"], metrics=["dau"], period="last_30d")
   → overlay chart
   → "Команда A: ~12K (+3%), Команда B: ~8K (+7%). B растёт быстрее."

👤 "А если запустим акцию -20% на 2 недели?"
🤖 → simulate_promo(discount=0.2, duration_days=14, ...)
   → график "было / прогноз"
   → "Uplift конверсии +15-25%. Revenue: -5% краткосрочно, +8% за квартал."
```

## 5.3 Data Collector Skill

```
┌─────────────────────────────────────────────────────────────┐
│  DATA COLLECTOR SKILL                                       │
│                                                             │
│  Scheduled Jobs:                                            │
│  • Ежечасно: DAU, конверсии, revenue                        │
│  • Ежедневно: retention когорты, юнит-экономика             │
│  • Еженедельно: полный пересчёт агрегатов                   │
│                                                             │
│  Pipeline: DWH → Extract → Transform → Cache → Notify       │
│                                                             │
│  Config (metrics_config.yaml):                              │
│    - name: dau                                              │
│      source_table: events                                   │
│      query: "SELECT date, COUNT(DISTINCT user_id)..."       │
│      schedule: "*/60 * * * *"                               │
│      cache_ttl: 3600                                        │
│      dimensions: [platform, country, segment]               │
└─────────────────────────────────────────────────────────────┘
```
