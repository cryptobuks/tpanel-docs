---
sidebar_position: 29
title: upload_files_exists
description: 上传前批量检查文件是否已存在
---

# upload_files_exists

上传文件前批量检查目标路径下是否已有同名文件，返回已存在的文件列表。

- **路由**：`POST /files`
- **action**：`upload_files_exists`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `upload_files_exists` |
| files | 是 | String | 待检查的文件路径列表，多个用 `\n` 分隔 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| - | Array | 已存在的文件路径列表，空数组 `[]` 表示无冲突 |

## 示例

### 请求

```
POST /files HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=upload_files_exists&files=/www/wwwroot/index.html
```

### 响应

```json
[]
```
