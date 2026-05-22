---
sidebar_position: 28
title: ToBackup
description: 备份网站文件
---

# ToBackup

备份指定网站的所有文件。

- **路由**：`POST /site`
- **action**：`ToBackup`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `ToBackup` |
| id | 是 | Integer | 网站 ID |

## 示例

```
POST /site HTTP/1.1
Content-Type: application/x-www-form-urlencoded

action=ToBackup&id=1
```

```json
{"status": true, "msg": "备份成功!"}
```
