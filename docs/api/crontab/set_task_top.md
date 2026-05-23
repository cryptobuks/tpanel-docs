---
sidebar_position: 21
title: set_task_top
description: 置顶计划任务
---

# set_task_top

将指定计划任务置顶显示。

- **路由**：`POST /crontab`
- **action**：`set_task_top`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `set_task_top` |
| id | 是 | Integer | 任务 ID |

## 示例

```json
{"list": []}
```
