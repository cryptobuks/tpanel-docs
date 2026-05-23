---
sidebar_position: 24
title: repair_crontab_service
description: 修复计划任务服务（crond）
---

# repair_crontab_service

尝试修复 crond 计划任务服务。

- **路由**：`POST /crontab`
- **action**：`repair_crontab_service`

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| - | Boolean | `true` 修复成功 / `false` 无需修复 |

## 示例

```
false
```
