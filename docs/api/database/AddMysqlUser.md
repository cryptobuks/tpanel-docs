---
sidebar_position: 9
title: AddMysqlUser
description: 创建新的 MySQL 用户
---

# AddMysqlUser

在指定 MySQL 服务器上创建新用户。

- **路由**：`POST /database`
- **action**：`AddMysqlUser`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `AddMysqlUser` |
| sid | 是 | Integer | 服务器 ID，`0` = 本地 |
| username | 是 | String | 用户名 |
| password | 是 | String | 密码 |
| address | 是 | String | 访问来源（`%` 任意） |
| db_user | 是 | String | 同 username |
| host | 是 | String | 主机限制，通常 `%` |

## 示例

```
POST /database HTTP/1.1
Content-Type: application/x-www-form-urlencoded

action=AddMysqlUser&sid=0&username=newuser&password=Test@2024&address=%25&db_user=newuser&host=%25
```

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | 请求结果，`true` 表示成功 |
| msg | String | 提示信息 |

```json
{"status": true, "msg": "添加成功"}
```

## 相关接口

- [DelMysqlUser](./DelMysqlUser.md) — 删除用户
