---
sidebar_position: 33
title: find_databases_by_name_and_type
description: 按数据库类型和名称搜索数据库
---

# find_databases_by_name_and_type

根据数据库类型（如 `mysql`）和名称搜索数据库列表。

- **路由**：`POST /database`
- **action**：`find_databases_by_name_and_type`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `find_databases_by_name_and_type` |
| db_type | 是 | String | 数据库类型，如 `mysql` |
| name | 是 | String | 数据库名称（支持模糊匹配） |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 查询成功 |
| msg | Array | 匹配的数据库列表，无结果时为空数组 `[]` |

## 示例

### 请求

```
POST /database HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=find_databases_by_name_and_type&db_type=mysql&name=test
```

### 响应

```json
{"status": true, "msg": []}
```
