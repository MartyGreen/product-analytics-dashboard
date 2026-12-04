# 4. Слой данных (Data Layer)

## 4.1 Semantic Layer — ключевой компонент

Semantic Layer — абстракция между «сырыми» таблицами DWH и пользовательскими
запросами. Это то, что позволяет продактам работать с данными, не зная SQL.

```
Пользователь видит:          Semantic Layer:            DWH:
┌──────────────────┐    ┌──────────────────────┐    ┌──────────────┐
│ "DAU"            │───▶│ metric: dau           │───▶│ SELECT       │
│ "Конверсия"      │    │   table: events       │    │   COUNT(DIST │
│ "ARPU"           │    │   agg: count_distinct  │    │   user_id)   │
│ "Retention D7"   │    │   dimension: date     │    │ FROM events  │
│                  │    │   filter: ...         │    │ WHERE ...    │
└──────────────────┘    └──────────────────────┘    └──────────────┘
```

## 4.2 Метрики — иерархия

```
Metric Catalog
├── 📊 Product Metrics
│   ├── Engagement: DAU/WAU/MAU, Session Duration, Feature Adoption
│   ├── Retention: D1/D7/D30, Cohort Retention, Churn Rate
│   ├── Conversion: Funnel Steps, Activation Rate, Trial-to-Paid
│   └── Revenue: MRR/ARR, ARPU/ARPPU, LTV, Revenue by Segment
│
├── 💰 Unit Economics
│   ├── CAC, LTV/CAC Ratio, Payback Period
│   └── Gross Margin, Contribution Margin
│
├── 📈 Growth Metrics
│   ├── New Users, Organic vs Paid
│   └── Viral Coefficient, Growth Rate (WoW, MoM)
│
└── 👥 Team Metrics
    └── Velocity, Lead Time, Cycle Time, Throughput
```

## 4.3 Кэширование и агрегаты

```
┌─────────────────────────────────────────────────┐
│  Caching Strategy                               │
│                                                 │
│  L1: In-Memory (application level)              │
│      TTL: 1-5 min | Для: открытые дашборды      │
│                                                 │
│  L2: Redis / Memcached                          │
│      TTL: 15-60 min | Для: популярные запросы   │
│                                                 │
│  L3: Materialized Views / Pre-computed tables   │
│      Refresh: hourly/daily | Для: retention,    │
│      cohorts, тяжёлые агрегаты                  │
│                                                 │
│  Invalidation:                                  │
│      • По событию (новые данные в DWH)          │
│      • По TTL                                   │
│      • Ручной (кнопка "обновить")               │
└─────────────────────────────────────────────────┘
```
