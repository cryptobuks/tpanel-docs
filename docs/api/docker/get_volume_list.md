---
sidebar_position: 5
title: get_volume_list
description: 获取 Docker 存储卷列表
---

# get_volume_list

获取 Docker 宿主机上所有数据卷。

- **路由**：`GET /btdocker/volume/get_volume_list`

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| - | Array | 存储卷列表，每项含 `name`、`driver`、`mountpoint` |

## 示例

```json
[{"name": "baota_volume", "driver": "local", "mountpoint": "/var/lib/docker/volumes/baota_volume/_data"}]
```
