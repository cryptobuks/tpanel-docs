---
sidebar_position: 6
title: DeleteDatabase
description: 删除 MySQL 数据库及关联用户
---

# DeleteDatabase

删除指定数据库，同时删除关联用户及权限。

- **路由**：`POST /database`
- **action**：`DeleteDatabase`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `DeleteDatabase` |
| id | 是 | Integer | 数据库在 `databases` SQLite 表中的 ID（**非 MySQL 服务器 ID**） |
| sid | 是 | Integer | 服务器 ID，`0` = 本地 |
| name | 是 | String | 数据库名 |
| db_user | 是 | String | 数据库用户名 |

### 获取数据库 ID

通过 `/data` 接口查询：

```
action=getData&table=databases&type=-1
```

## 示例

```
POST /database HTTP/1.1
Content-Type: application/x-www-form-urlencoded

action=DeleteDatabase&id=5&sid=0&name=bt_doc_test&db_user=bt_doc_test
```

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | 请求结果，`true` 表示成功 |
| msg | String | 提示信息 |

```json
{"status": true, "msg": "删除成功"}
```
