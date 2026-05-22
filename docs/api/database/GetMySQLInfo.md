---
sidebar_position: 3
title: GetMySQLInfo
description: 获取 MySQL 基本配置信息（数据目录、端口）
---

# GetMySQLInfo

获取本地 MySQL / MariaDB 的数据目录和监听端口。

- **路由**：`POST /database`
- **action**：`GetMySQLInfo`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `GetMySQLInfo` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| datadir | String | MySQL 数据目录路径 |
| port | String | MySQL 监听端口 |

## 示例

### 响应

```json
{"datadir": "/www/server/data", "port": "3306"}
```
