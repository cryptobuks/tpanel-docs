---
sidebar_position: 5
title: GetFileAccess
description: 获取文件权限和所有者信息
---

# GetFileAccess

获取文件的权限（chmod）、所有者（chown）及系统用户列表。

- **路由**：`POST /files`
- **action**：`GetFileAccess`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | `GetFileAccess` |
| filename | 是 | String | 文件路径 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| chmod | String | 权限位，如 `644` |
| chown | String | 所有者，如 `www` |
| users | Array | 系统可用用户列表 |

## 示例

```json
{"chmod": "644", "chown": "www", "users": ["www", "root", "mysql", "nobody"]}
```
