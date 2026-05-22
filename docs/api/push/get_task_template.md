---
sidebar_position: 3
title: get_task_template
description: 获取消息推送任务模板列表
---

# get_task_template

获取消息推送的告警任务模板列表。

- **路由**：`POST /push`
- **action**：`get_task_template`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_task_template` |

## 输出

返回数组，每项为一个告警模板组，包含 `title` 和 `template` 字段。

```json
[{"title": "常用告警设置", "template": []}]
```
