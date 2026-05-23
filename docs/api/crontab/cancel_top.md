---
sidebar_position: 20
title: cancel_top
description: 取消计划任务的置顶状态
---

# cancel_top

取消指定计划任务的置顶。

- **路由**：`POST /crontab`
- **action**：`cancel_top`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `cancel_top` |
| id | 是 | Integer | 任务 ID |

## 示例

```json
{"status": true, "msg": "取消置顶成功！"}
```
