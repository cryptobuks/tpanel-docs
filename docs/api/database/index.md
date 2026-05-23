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


> 路由 `POST /database` | 已验证 32 个接口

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
- [GetDatabaseList](./GetDatabaseList.md) — 所有数据库（SHOW DATABASES）
- [GetDatabasesList](./GetDatabasesList.md) — 面板管理的数据库
- [get_database_table](./get_database_table.md) — 数据库表列表
- [GetInfo](./GetInfo.md) — 数据库详情
- [find_databases_by_name_and_type](./find_databases_by_name_and_type.md) — 按类型搜索

### 用户管理

- [GetMysqlUser](./GetMysqlUser.md) — 用户列表及权限
- [AddMysqlUser](./AddMysqlUser.md) — 创建用户
- [DelMysqlUser](./DelMysqlUser.md) — 删除用户
- [GetPushUser](./GetPushUser.md) — 推送用户
- [GeUserHostList](./GeUserHostList.md) — 用户 Host 列表

### 备份与导入

- [ToBackup](./ToBackup.md) — 备份数据库
- [GetBackup](./GetBackup.md) — 备份文件列表
- [GetAllBackup](./GetAllBackup.md) — 全部备份
- [GetImportLog](./GetImportLog.md) — 导入日志
- [GetImportStatus](./GetImportStatus.md) — 导入状态

### 状态与配置

- [GetMySQLInfo](./GetMySQLInfo.md) — MySQL 配置
- [GetDbStatus](./GetDbStatus.md) — 数据库服务状态
- [GetRunStatus](./GetRunStatus.md) — 运行状态
- [GetTimeOut](./GetTimeOut.md) — 超时配置
- [SetTimeOut](./SetTimeOut.md) — 设置超时
- [GetCloudServer](./GetCloudServer.md) — 数据库服务器列表
- [get_mysql_status](./get_mysql_status.md) — MySQL 状态
- [GetSlowLogs](./GetSlowLogs.md) — 慢查询日志
- [GetErrorLog](./GetErrorLog.md) — 错误日志
- [GetLoginFailed](./GetLoginFailed.md) — 登录失败跟踪
- [GetMysqlCommands](./GetMysqlCommands.md) — MySQL 命令
- [GetValidatePasswordConfig](./GetValidatePasswordConfig.md) — 密码验证配置

### 二进制日志

- [BinLog](./BinLog.md) — 二进制日志管理
- [ClearMySQLBinlog](./ClearMySQLBinlog.md) — 清理 binlog

### 分类与任务

- [view_database_types](./view_database_types.md) — 分类列表
- [get_restart_task](./get_restart_task.md) — MySQL 守护任务
- [set_restart_task](./set_restart_task.md) — 设置守护任务
