---
sidebar_position: 12
title: find_ftp
description: 按 ID 查找 FTP 用户信息
---

# find_ftp

根据 FTP 用户 ID 查找用户详情。

- **路由**：`POST /ftp`
- **action**：`find_ftp`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `find_ftp` |
| id | 是 | Integer | FTP 用户 ID |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` |
| msg | Array | 用户信息列表 |

## 示例

```json
{"status": true, "msg": []}
```
