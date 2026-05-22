---
sidebar_position: 11
title: get_database_table
description: 获取指定数据库中所有表的列表
---

# get_database_table

获取指定数据库中所有表的列表（执行 `SHOW TABLES`）。

- **路由**：`POST /database`
- **action**：`get_database_table`
- **返回类型**：Array（二维数组）

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_database_table` |
| sid | 是 | Integer | 服务器 ID，`0` = 本地 |
| name | 是 | String | 数据库名 |

## 示例

```
POST /database HTTP/1.1
Content-Type: application/x-www-form-urlencoded

action=get_database_table&sid=0&name=mysql
```

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | 请求结果，`true` 表示成功 |
| msg | String | 提示信息 |

```json
[["columns_priv"], ["db"], ["event"], ["func"], ["help_topic"], ["user"]]
```
