---
sidebar_position: 11
title: GetMysqlCommands
description: 获取 MySQL 支持的命令类型列表
---

# GetMysqlCommands

获取 MySQL 支持的 SQL 命令类型列表。

- **路由**：`POST /database`
- **action**：`GetMysqlCommands`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `GetMysqlCommands` |

## 输出

返回数组，包含 MySQL 支持的 SQL 命令。

## 示例

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | 请求结果，`true` 表示成功 |
| msg | String | 提示信息 |

```json
["SELECT", "INSERT", "UPDATE", "DELETE", "REPLACE", "CREATE DATABASE", "DROP DATABASE", "CREATE TABLE", "DROP TABLE", "ALTER TABLE", "CREATE INDEX", "DROP INDEX", "ALTER DATABASE", "TRUNCATE TABLE"]
```
