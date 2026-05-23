---
sidebar_position: 29
title: GetLogs
description: 获取计划任务的执行日志
---

# GetLogs

获取指定计划任务的执行日志内容。

- **路由**：`POST /crontab`
- **action**：`GetLogs`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `GetLogs` |
| id | 是 | Integer | 任务 ID |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 成功 |
| msg | String | 日志内容，无日志时返回 `当前日志为空!` |

## 示例

```json
{"status": true, "msg": ""}
```
