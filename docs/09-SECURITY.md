# 9. Безопасность и доступы

## RBAC (Role-Based Access Control)

| Роль | Права |
|------|-------|
| **Admin** | Управление источниками, каталогом, пользователями, конфигурация скилов |
| **Team Lead** | Просмотр своей команды + cross-team, создание/шаринг дашбордов, моделирование, AI агент |
| **Product Manager** | Просмотр своей команды, личные дашборды, моделирование, AI агент |
| **Viewer** | Просмотр расшаренных дашбордов, AI агент (read-only) |

## Data Sensitivity

- Revenue данные — только Lead+ roles
- User PII — masked / aggregated
- Row-level security по команде
- Audit log всех запросов к данным
