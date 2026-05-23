---
sidebar_position: 30
title: DelLogs
description: 清空指定计划任务的执行日志
---

# DelLogs

清空指定计划任务的全部执行日志。

- **路由**：`POST /crontab`
- **action**：`DelLogs`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `DelLogs` |
| id | 是 | Integer | 任务 ID |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 清空成功 |

## 示例

```json
{"status": true, "msg": "任务日志已清空!"}
```
