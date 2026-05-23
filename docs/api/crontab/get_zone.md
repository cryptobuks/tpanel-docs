---
sidebar_position: 7
title: get_zone
description: 获取系统支持的时区列表
---

# get_zone

获取系统支持的所有时区，按大洲分组。

- **路由**：`POST /crontab`
- **action**：`get_zone`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_zone` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| - | Object | 以洲名为 key，时区城市列表为 value |

## 示例

```json
{"Africa": ["Abidjan", "Accra", ...], "Asia": ["Shanghai", "Tokyo", ...], ...}
```
