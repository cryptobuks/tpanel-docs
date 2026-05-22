---
sidebar_position: 13
title: GetCloudServer
description: 获取数据库服务器列表（本地 + 远程）
---

# GetCloudServer

获取所有数据库服务器列表，包括本地 MySQL 和已添加的远程服务器。

- **路由**：`POST /database`
- **action**：`GetCloudServer`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `GetCloudServer` |

## 输出参数

返回数组，每项：

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| id | Integer | 服务器 ID，`0` = 本地 |
| db_host | String | 主机地址 |
| db_port | Integer | 端口 |
| db_user | String | 连接用户名 |
| ps | String | 备注说明 |

## 示例

```json
[{
    "id": 0,
    "db_host": "127.0.0.1",
    "db_port": 3306,
    "db_user": "root",
    "db_password": "",
    "ps": "本地服务器",
    "addtime": 0
}]
```
