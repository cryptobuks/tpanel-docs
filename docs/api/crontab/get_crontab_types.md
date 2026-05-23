---
sidebar_position: 9
title: get_crontab_types
description: 获取计划任务的分类列表
---

# get_crontab_types

获取用户自定义的计划任务分类列表。

- **路由**：`POST /crontab`
- **action**：`get_crontab_types`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_crontab_types` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 成功 |
| msg | Array | 分类列表 |

## 示例

```json
{"status": true, "msg": []}
```
