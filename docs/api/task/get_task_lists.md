---
sidebar_position: 1
title: get_task_lists
description: 获取后台任务队列列表
---

# get_task_lists / get_task_find

获取面板后台任务队列信息。

- **路由**：`POST /task`
- **action**：`get_task_lists` 或 `get_task_find`

## get_task_lists

获取当前任务队列列表。

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | `get_task_lists` |

返回空数组表示队列为空。

## get_task_find

查询特定任务。

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | `get_task_find` |

## 示例

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | 请求结果，`true` 表示成功 |
| msg | String | 提示信息 |

```json
[]
```
