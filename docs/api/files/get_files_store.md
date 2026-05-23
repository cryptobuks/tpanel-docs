---
sidebar_position: 16
title: get_files_store
description: 获取文件管理中收藏的目录列表
---

# get_files_store

获取用户收藏/标记的目录列表。

- **路由**：`POST /files`
- **action**：`get_files_store`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_files_store` |

无其他参数。

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| - | Array | 收藏目录列表，每项含 `path`、`name`、`type` |

## 示例

### 请求

```
POST /files HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=get_files_store
```

### 响应

```json
[]
```
