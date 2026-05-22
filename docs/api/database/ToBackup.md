---
sidebar_position: 8
title: ToBackup
description: 备份指定 MySQL 数据库
---

# ToBackup

备份指定数据库，生成 `.sql.gz` 文件存入面板备份目录。

- **路由**：`POST /database`
- **action**：`ToBackup`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `ToBackup` |
| id | 是 | Integer | 数据库在 `databases` SQLite 表中的 ID |
| sid | 是 | Integer | 服务器 ID，`0` = 本地 |

## 示例

```
POST /database HTTP/1.1
Content-Type: application/x-www-form-urlencoded

action=ToBackup&id=1&sid=0
```

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | 请求结果，`true` 表示成功 |
| msg | String | 提示信息 |

```json
{"status": true, "msg": "备份成功!"}
```
