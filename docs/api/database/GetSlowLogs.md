---
sidebar_position: 13
title: GetSlowLogs
description: 获取 MySQL 慢查询日志
---

# GetSlowLogs

获取 MySQL 慢查询日志内容。

- **路由**：`POST /database`
- **action**：`GetSlowLogs`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `GetSlowLogs` |

## 输出

返回 MySQL 慢查询日志文本。开头包含 MySQL 版本和启动信息。

## 示例

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | 请求结果，`true` 表示成功 |
| msg | String | 提示信息 |

```
/www/server/mysql/bin/mysqld, Version: 5.7.44-log (Source distribution).
started with: Tcp port: 3306  Unix socket: /tmp/mysql.sock
```
