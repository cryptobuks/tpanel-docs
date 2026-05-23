---
sidebar_position: 13
title: get_databases
description: 获取数据库名称列表（简化版）
---

# get_databases

获取数据库名称的简化列表，用于计划任务配置。

- **路由**：`POST /crontab`
- **action**：`get_databases`

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` |
| data | Array\<Object\> | 数据库列表 |

## 示例

```json
{"status": true, "data": [{"name": "bt_api_test_new", "value": "bt_api_test_new"}]}
```
