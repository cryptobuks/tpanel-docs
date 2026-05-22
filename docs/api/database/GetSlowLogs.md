---
sidebar_position: 13
title: GetSlowLogs
description: 获取 MySQL 慢查询日志内容
---

# GetSlowLogs

获取 MySQL 慢查询日志的完整文本内容。

- **路由**：`POST /database`
- **action**：`GetSlowLogs`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `GetSlowLogs` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 获取成功 |
| msg | String | 慢查询日志完整文本，开头包含 MySQL 版本和启动参数 |

## 示例

```json
{
    "status": true,
    "msg": "/www/server/mysql/bin/mysqld, Version: 5.7.44-log (Source distribution).\nstarted with: Tcp port: 3306  Unix socket: /tmp/mysql.sock\n..."
}
```
