---
sidebar_position: 2
title: CreateFile
description: 创建文件或目录
---

# CreateFile / CreateDir / DeleteFile / DeleteDir

文件和目录的基本 CRUD 操作。

- **路由**：`POST /files`

## CreateFile

创建空文件。

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | `CreateFile` |
| path | 是 | String | 文件完整路径 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | 请求结果，`true` 表示成功 |
| msg | String | 提示信息 |

```json
{"status": true, "msg": "文件创建成功!"}
```

## CreateDir

创建目录。

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | `CreateDir` |
| path | 是 | String | 目录路径 |

```json
{"status": true, "msg": "目录创建成功!"}
```

## DeleteFile

删除文件（移入回收站）。

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | `DeleteFile` |
| path | 是 | String | 文件路径 |

## DeleteDir

删除目录（移入回收站）。

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | `DeleteDir` |
| path | 是 | String | 目录路径 |
