---
sidebar_position: 17
title: view_database_types
description: 获取数据库分类列表
---

# view_database_types

获取数据库类型分类列表（本地服务器 + 自定义分类）。

- **路由**：`POST /database`
- **action**：`view_database_types`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `view_database_types` |
| db_type | 是 | String | 数据库类型，如 `mysql` |

## 示例

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | 请求结果，`true` 表示成功 |
| msg | String | 提示信息 |

```json
{"status": true, "msg": [{"id": 0, "ps": "本地服务器", "db_type": "mysql"}]}
```
