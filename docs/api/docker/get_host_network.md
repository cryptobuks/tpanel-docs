---
sidebar_position: 6
title: get_host_network
description: 获取 Docker 网络列表
---

# get_host_network

获取 Docker 宿主机上的所有网络（bridge、host、none 及自定义网络）。

- **路由**：`GET /btdocker/network/get_host_network`

## 示例

```json
[
  {"name": "bridge", "driver": "bridge"},
  {"name": "baota_net", "driver": "bridge"},
  {"name": "none", "driver": "null"},
  {"name": "host", "driver": "host"}
]
```
