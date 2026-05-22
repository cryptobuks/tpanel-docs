---
sidebar_position: 12
title: GetInfo
description: 获取面板管理的数据库详情（数据大小、表数量）
---

# GetInfo

获取面板 `databases` 表中指定数据库的详细信息（大小、表列表）。

- **路由**：`POST /database`
- **action**：`GetInfo`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `GetInfo` |
| db_name | 是 | String | 数据库名（必须在 `databases` 表中存在） |

> 只能查询通过面板创建的数据库。MySQL 系统库（mysql、sys 等）不在面板管理范围内。

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| data_size | String | 数据库数据大小 |
| database | String | 数据库名 |
| tables | Array | 表列表 |

## 示例

```json
{"data_size": "0.00b", "database": "bt_doc_test", "tables": []}
```
