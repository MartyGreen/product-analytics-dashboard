# 8. Моделирование и расчёты

## 8.1 Unit Economics Calculator

```
Input (из DWH + ручные параметры):
  • Revenue per User (ARPU)     ← из данных
  • Customer Acquisition Cost    ← из данных / ручной
  • Churn Rate                   ← из данных
  • Gross Margin                 ← ручной
  • Avg Order Value              ← из данных

Calculations:
  LTV = ARPU × Gross_Margin / Churn_Rate
  LTV/CAC Ratio = LTV / CAC
  Payback Period = CAC / (ARPU × Gross_Margin)
  Break-even Users = Fixed_Costs / Contribution_Margin

Output:
  📊 LTV/CAC Graph (по когортам)
  📊 Payback Period Timeline
  📊 Sensitivity Analysis (что если CAC ±20%?)
  📊 Break-even chart
  🎯 Рекомендация: "LTV/CAC = 3.2 ✅ Здоровый бизнес"
```

## 8.2 What-If Scenarios

```
Слайдеры:
  CAC:         $15  ◀══════●════▶  (текущий: $12)
  Churn Rate:  8%   ◀═══●═══════▶  (текущий: 5%)
  ARPU:        $25  ◀════════●══▶  (текущий: $22)
  Discount:    20%  ◀═══●═══════▶  (текущий: 0%)

  → Мгновенный пересчёт всех метрик
  → График: "текущее" vs "сценарий" overlay
  → Подсветка: какие метрики стали лучше/хуже
```
