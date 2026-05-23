---
sidebar_position: 32
title: clear_logs
description: 清除计划任务的日志文件
---

# clear_logs

清除指定计划任务的日志记录。

- **路由**：`POST /crontab`
- **action**：`clear_logs`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `clear_logs` |
| id | 是 | Integer | 任务 ID |

## 示例

```json
{"status": true, "msg": "清除成功！"}
```
