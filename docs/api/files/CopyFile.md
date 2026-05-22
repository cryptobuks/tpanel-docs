---
sidebar_position: 3
title: CopyFile
description: 复制或移动文件/目录
---

# CopyFile / MvFile

复制或移动文件/目录。

- **路由**：`POST /files`

## CopyFile

复制文件或目录。

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | `CopyFile` |
| sfile | 是 | String | 源文件路径 |
| dfile | 是 | String | 目标文件路径 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | 请求结果，`true` 表示成功 |
| msg | String | 提示信息 |

```json
{"status": true, "msg": "文件复制成功!"}
```

## MvFile

移动（重命名）文件或目录。

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | `MvFile` |
| sfile | 是 | String | 源文件路径 |
| dfile | 是 | String | 目标文件路径 |

```json
{"status": true, "msg": "移动文件或目录成功!"}
```
