---
sidebar_position: 4
title: image_list
description: 获取本地 Docker 镜像列表
---

# image_list

获取 Docker 宿主机上已下载的所有镜像。

- **路由**：`GET /btdocker/image/image_list`

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| - | Array | 镜像列表，每项含 `id`、`name`、`tag`、`size`、`used` |

## 示例

```json
[{"id": "sha256:8ac3ed6c...", "name": "allinssl/allinssl:latest", "size": 65204540, "used": 1}]
```
