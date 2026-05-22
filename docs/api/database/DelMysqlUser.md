---
sidebar_position: 18
title: DelMysqlUser
description: 删除 MySQL 用户
---

# DelMysqlUser

删除 MySQL 服务器上的指定用户。

- **路由**：`POST /database`
- **action**：`DelMysqlUser`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `DelMysqlUser` |
| sid | 是 | Integer | 服务器 ID，`0` = 本地 |
| username | 是 | String | 要删除的用户名 |
| host | 是 | String | 主机，通常 `%` |

## 示例

```
POST /database HTTP/1.1
Content-Type: application/x-www-form-urlencoded

action=DelMysqlUser&sid=0&username=bt_tmp_del&host=%25
```

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | 请求结果，`true` 表示成功 |
| msg | String | 提示信息 |

```json
{"status": true, "msg": "删除成功"}
```
