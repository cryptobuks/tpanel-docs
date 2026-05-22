---
sidebar_position: 15
title: GetAllBackup
description: 获取所有数据库备份列表
---

# GetAllBackup

获取所有数据库的备份文件列表。

- **路由**：`POST /database`
- **action**：`GetAllBackup`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `GetAllBackup` |
| p | 否 | Integer | 页码 |
| limit | 否 | Integer | 每页数量 |

## 示例

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | 请求结果，`true` 表示成功 |
| msg | String | 提示信息 |

```json
{"status": true, "msg": "OK", "data": [], "page": "<div>分页</div>"}
```
