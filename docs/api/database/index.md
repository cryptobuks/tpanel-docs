---
sidebar_position: 0
title: 数据库管理
description: 宝塔面板数据库管理 API — MySQL 数据库创建、备份、用户权限管理
keywords: [宝塔面板, API, 数据库管理, MySQL, MariaDB, BT Panel]
---

# 数据库管理 API

:::warning
API 接口可能随面板版本变更，**不保证稳定性**，仅供参考。
:::


> 路由 `POST /database` | 已验证 16 个接口

管理 MySQL 数据库的创建、删除、备份、用户权限等操作。

## 通用参数

多数接口需要 `sid` 参数指定数据库服务器：

| 值 | 说明 |
|----|------|
| `0` | 本地 MySQL / MariaDB |
| 其他 | `database_servers` 表中远程服务器 ID |

> 部分接口的 `id` 参数指 `databases` SQLite 表中的记录 ID，**不是** MySQL 服务器 ID。可通过 `/data` 接口查询获取。

## 接口列表

### 数据库操作

- [AddDatabase](./AddDatabase.md) — 创建数据库及用户
- [DeleteDatabase](./DeleteDatabase.md) — 删除数据库
- [GetDatabaseList](./GetDatabaseList.md) — 所有数据库列表（SHOW DATABASES）
- [GetDatabasesList](./GetDatabasesList.md) — 面板管理的数据库列表
- [get_database_table](./get_database_table.md) — 数据库表列表（SHOW TABLES）
- [GetInfo](./GetInfo.md) — 数据库详情

### 用户管理

- [GetMysqlUser](./GetMysqlUser.md) — 用户列表及权限
- [AddMysqlUser](./AddMysqlUser.md) — 创建用户

### 备份

- [ToBackup](./ToBackup.md) — 备份数据库
- [GetBackup](./GetBackup.md) — 备份文件列表

### 状态与配置

- [GetMySQLInfo](./GetMySQLInfo.md) — MySQL 基本配置（datadir/port）
- [GetRunStatus](./GetRunStatus.md) — 运行状态变量
- [GetTimeOut](./GetTimeOut.md) — 超时配置
- [GetCloudServer](./GetCloudServer.md) — 数据库服务器列表

### 二进制日志

- [BinLog](./BinLog.md) — 二进制日志管理（开启/关闭/查看/清理）
