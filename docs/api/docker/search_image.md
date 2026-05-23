---
sidebar_position: 13
title: search (镜像)
description: 搜索 Docker Hub 上的镜像
---

# search (镜像)

搜索 Docker Hub 上的公开镜像。

- **路由**：`GET /btdocker/image/search`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| keyword | 是 | String | 搜索关键词，如 `nginx` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| - | Array\<Object\> | 搜索结果，每项含 `name`、`description`、`star_count`、`is_official` |

## 示例

```json
[{"name": "nginx", "description": "Nginx的官方版本。", "star_count": 19712, "is_official": 1}]
```
