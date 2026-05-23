---
sidebar_position: 28
title: list_backups
description: 获取已配置的云存储备份列表（七牛/阿里云OSS/百度云等）
---

# list_backups

列出已配置的云存储备份方案，包括本地和各类云存储。

- **路由**：`POST /files`
- **action**：`list_backups`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `list_backups` |

无其他参数。

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| - | Array | 备份配置列表，每项含 `name`(类型名称)、`path`(路径) 等 |

## 示例

### 请求

```
POST /files HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=list_backups
```

### 响应

```json
[]
```
