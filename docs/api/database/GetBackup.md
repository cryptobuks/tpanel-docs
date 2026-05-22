---
sidebar_position: 15
title: GetBackup
description: 获取数据库备份文件列表
---

# GetBackup / GetAllBackup

获取数据库备份文件列表。

- **路由**：`POST /database`
- **action**：`GetBackup` 或 `GetAllBackup`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | `GetBackup` 或 `GetAllBackup` |
| p | 否 | Integer | 页码 |
| limit | 否 | Integer | 每页数量 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | 请求结果 |
| data | Array | 备份文件列表 |
| data[].name | String | 备份文件名 |
| data[].path | String | 备份文件路径 |
| data[].size | String | 文件大小 |
| data[].addtime | String | 备份时间 |
| page | String | 分页 HTML |

## 示例

```json
{
    "status": true, "msg": "OK",
    "data": [{"name": "bt_db_2026-05.sql.zip", "path": "/www/backup/database/...", "size": "1.5 KB", "addtime": "2026-05-22 09:04:41"}],
    "page": "<div>分页信息</div>"
}
```
